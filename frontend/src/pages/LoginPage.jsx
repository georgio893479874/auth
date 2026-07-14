import { useState } from "react";
import LoginForm from "../components/forms/LoginForm";
import RegisterForm from "../components/forms/RegisterForm";

const LoginPage = () => {
  const [type, setType] = useState("register");
  return (
    <div className="login-page">
      <main className="login-page-main">

        {type == "register" && (
          <>
            <RegisterForm />
            <p>
              Вже зареєстровані?
              <span className="form-link" onClick={() => setType("login")}>Увійти</span>
            </p>
          </>
        )}

        {type == "login" && (
          <>
            <LoginForm />
            <p>
              Ще не зареєстровані?
              <span className="form-link" onClick={() => setType("register")}>Зареєструватись</span>
            </p>
          </>
        )}
        
      </main>
    </div>
  );
};
export default LoginPage;
