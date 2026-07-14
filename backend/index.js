import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

import dotenv from "dotenv";


import { User } from "./models/User.js";
import { connectDB } from "./db/db.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(bodyParser.json());
app.use(cookieParser());


await connectDB();

const getToken = (typeToken, id) => {
  if (typeToken == "accessToken") {
    return jwt.sign({ id: id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
  } else if (typeToken == "refreshToken") {
    return jwt.sign({ id: id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
  }
};

app.post("/users", async (req, res) => {
  console.log("req.body", req.body);
  try {
    const user = new User(req.body);
    const savedUser = await user.save();

    const { password, ...userToSend } = savedUser.toObject();

    return res.send({ user: userToSend });
  } catch (e) {
    console.log("create user error", e);
    return res
      .status(401)
      .send({ isError: true, message: "Не вдалось зареєструвати користувача" });
  }
});

app.post("/auth/session", (req, res) => {
  console.log('req.body.id', req.body.id)

  const refreshToken = getToken("refreshToken", req.body.id);
  const accessToken = getToken("accessToken", req.body.id);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });

  return res.send({ accessToken });
});

app.post("/auth/login", async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    password: req.body.password,
  });

  if (!user) {
    return res
      .status(401)
      .send({ isError: true, message: "Такого користувача не знайдено" });
  }


  const refreshToken = getToken("refreshToken", user._id);
  const accessToken = getToken("accessToken", user._id);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });

  return res.send({ accessToken });
});


app.get("/auth/verify", async (req, res) => {

  // headers 
  // authorization  -  ['Bearer', 'ljkklj32.234ljklj234.jlkjhjkhjkdfgh']

  const accessToken = req.headers.authorization.split(" ")[1];
  console.log("req.cookies", req.cookies);

  let user;

  try {
    const { id } = jwt.decode(req.cookies.refreshToken);
    
    const userData = await User.findById(id);
    console.log(userData)

    const { password, ...otherData } = userData.toObject();
    user = otherData;

  } catch (e) {
    return res
      .status(401)
      .send({ isError: true, message: "Ви не авторизовані" });
  }

  try {
    jwt.verify(accessToken, process.env.JWT_SECRET);
    return res.send({ isError: false, message: "Ви авторизовані", user });
  } catch (e) {
    try {
      console.log("req.cookies.refreshToken", req.cookies.refreshToken);
      jwt.verify(req.cookies.refreshToken, process.env.JWT_SECRET);

      const accessToken = getToken("accessToken", id);
      return res.send({
        isError: false,
        message: "Ви авторизовані",
        accessToken,
        user,
      });
    } catch (e) {
      return res
        .status(401)
        .send({ isError: true, message: "Ви не авторизовані" });
    }
  }



});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
