import { useEffect, useState } from "react";
import { register } from "../../services/users";
import {useNavigate} from 'react-router-dom'
import { createSession } from "../../services/auth";

const RegisterForm = () => {

  const navigate = useNavigate()
  

  const [values, setValues] = useState({
    name: "",
    lastname: "",
    password: "",
    email: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    lastname: "",
    password: "",
    email: "",
  });

  useEffect(() => {
    setErrors({ ...errors, name: "" });
  }, [values.name]);

  useEffect(() => {
    setErrors({ ...errors, lastname: "" });
  }, [values.lastname]);

  useEffect(() => {
    setErrors({ ...errors, password: "" });
  }, [values.password]);

  useEffect(() => {
    setErrors({ ...errors, email: "" });
  }, [values.email]);

  async function submitForm(e) {
    e.preventDefault();

    if (values.name.length < 2 || values.name.length > 20) {
      setErrors({ ...errors, name: "Імя має бути від 2 до 20 символів" });
      return;
    }
    if (!/^[a-zA-Zа-яА-Я]+$/.test(values.name)) {
      setErrors({ ...errors, name: "Імя має складатись лише з літер" });
      return;
    }

    if (values.lastname.length < 2 || values.lastname.length > 20) {
      setErrors({
        ...errors,
        lastname: "Прізвище має бути від 2 до 20 символів",
      });
      return;
    }



    if (!/^[a-zA-Zа-яА-Я]+$/.test(values.lastname)) {
      setErrors({
        ...errors,
        lastname: "Прізвище має складатись лише з літер",
      });
      return;
    }


    if (values.email.length < 2 || values.email.length > 40) {
      setErrors({ ...errors, email: "Емейл має бути від 2 до 40 символів" });
      return;
    }
    if (!values.email.includes('@')) {
      setErrors({ ...errors, email: "Емейл має містити символ '@'" });
      return;
    }

    if (values.password.length < 2 || values.password.length > 20) {
      setErrors({
        ...errors,
        password: "Пароль має бути від 2 до 20 символів",
      });
      return;
    }

    const user = await register(values)

    const accessToken = await createSession(user._id)

    localStorage.setItem('accessToken', accessToken)


    
      navigate('/profile')
      
 







  }

  return (
    <form onSubmit={submitForm} className="register-form">
      <h2 className="form-title">Зареєструватись</h2>
      <input
        className="input"
        onChange={(e) => {
          setValues({ ...values, name: e.target.value });
        }}
        value={values.name}
        type="text"
        placeholder="Ім’я"
      />
      <span className="form-error">{errors.name}</span>
      <input
        className="input"
        onChange={(e) => {
          setValues({...values, lastname: e.target.value});
        }}
        value={values.lastname}
        type="text"
        placeholder="Прізвище"
      />
      <span className="form-error">{errors.lastname}</span>

      <input
        className="input"
        onChange={(e) => {
          setValues({ ...values, email: e.target.value });
        }}
        value={values.email}
        type="email"
        placeholder="Email"
      />
      <span className="form-error">{errors.email}</span>

      <input
        className="input"
        onChange={(e) => {
          setValues({ ...values, password: e.target.value });
        }}
        value={values.password}
        type="password"
        placeholder="Пароль"
      />
      <span className="form-error">{errors.password}</span>

      <button className="btn register">Зареєструватись</button>
    </form>
  );
};
export default RegisterForm;
