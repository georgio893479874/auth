import { useEffect, useState } from "react";
import { verifySession } from "../services/auth";
import { Navigate } from "react-router-dom";

const ProfilePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function verify() {
      try {
        const userData = await verifySession();
        setUser(userData.user);
      } catch (e) {
        console.log("e", e);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    verify();
  }, []);

  return (
    <div>
      {isLoading ? (
        <p>is loading...</p>
      ) : user ? (
        <div className="user-profile">
          <div className="user-info">
            <span className="user-label">Ім'я:</span>
            <span className="user-value">{user.name}</span>
          </div>
          <div className="user-info">
            <span className="user-label">Прізвище:</span>
            <span className="user-value">{user.lastname}</span>
          </div>
          <div className="user-info">
            <span className="user-label">Email:</span>
            <span className="user-value">{user.email}</span>
          </div>
        </div>
      ) : (
        <Navigate to="/login" />
      )}
    </div>
  );
};
export default ProfilePage;
