import axios from "axios";
import { BASE_URL } from "../constants/constants";

export async function createSession(id) {
  const response = await axios.post(BASE_URL + "/auth/session", {id}, {withCredentials: true});
  return response?.data.accessToken;
}

export async function login(data) {
    const response = await axios.post(BASE_URL + "/auth/login", data, {withCredentials: true});
    return response?.data.accessToken;
  }

export async function verifySession() {
    const accessToken = localStorage.getItem('accessToken') || ''
  const response = await axios.get(BASE_URL + "/auth/verify", {
    headers: {
        Authorization: 'Bearer ' + accessToken
    },
    withCredentials: true,
  });
  return response?.data;
}
