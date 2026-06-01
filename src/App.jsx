import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Artical from "./Artical";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Navbar from "./Navbar";
import StudentProfile from "./StudentProfile";
import StudentForm from "./StudentForm";
import NoFound from "./NoFound";
import { useContext } from "react";
import { Context } from "./context/Context";

const ProtectedRoute = ({ user, children }) => {
  return user ? children : <Navigate to="/" replace />;
};

function App() {
  const { user } = useContext(Context);

  return (
    <BrowserRouter>
      {user && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route
          path="/student-profile"
          element={
            <ProtectedRoute user={user}>
              <StudentProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-form"
          element={
            <ProtectedRoute user={user}>
              <StudentForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/artical"
          element={
            <ProtectedRoute user={user}>
              <Artical />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NoFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
