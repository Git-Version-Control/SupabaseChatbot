import { Navigate } from "react-router-dom";
import { useAuth } from "../context/Auth";

const ProtectedRoute = ({ children }:any) => {
  const auth = useAuth();
  if (!auth || auth.session === undefined) {
    return <div>Loading...</div>;
  }
  const { session } = auth;
  console.log("ProtectedRoute session:", session);

  return session ? <>{children}</> : <Navigate to="/signin" />;
};

export default ProtectedRoute;
