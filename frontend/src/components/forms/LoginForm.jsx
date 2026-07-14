import { useEffect, useState } from "react";
import { login } from "../../services/auth";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    server: '',
  });

  useEffect(() => {
    setErrors({ ...errors, password: "", server: '' });
  }, [values.password]);

  useEffect(() => {
    setErrors({ ...errors, email: "", server: '' });
  }, [values.email]);

  async function submitForm(e) {
    e.preventDefault();

    if (values.email.length < 2 || values.email.length > 40) {
      setErrors({ ...errors, email: "Емейл має бути від 2 до 40 символів" });
      return;
    }
    if (!values.email.includes("@")) {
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

    try {
      const accessToken = await login(values);
      localStorage.setItem("accessToken", accessToken);
      navigate("/profile");
    } catch (e) {
      setErrors({...errors, server: e.response.data.message})
    }
  }

  return (
    <form onSubmit={submitForm} className="login-form">
      <h2 className="form-title">Увійти</h2>
      <input
        onChange={(e) => {
          setValues({ ...values, email: e.target.value });
        }}
        value={values.email}
        className="input"
        type="email"
        placeholder="Email"
      />
      <span className="form-error">{errors.email}</span>

      <input
        onChange={(e) => {
          setValues({ ...values, password: e.target.value });
        }}
        value={values.password}
        className="input"
        type="password"
        placeholder="Пароль"
      />
      <span className="form-error">{errors.password}</span>

      <button className="btn register">Увійти</button>
      <span className="form-error">{errors.server}</span>

    </form>
  );
};
export default LoginForm;
