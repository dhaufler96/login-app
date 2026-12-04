import { useState } from "react";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("signin");
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("");

  function handleRegistration(message) {
    setNotice(message);
    setPage("signin");
  }

  function handleLogin(data) {
    setUser(data);
    setNotice("");
  }

  function handleLogout() {
    setUser(null);
    setPage("signin");
    setNotice("");
  }

  function changePage(newPage) {
    setPage(newPage);
    setNotice("");
  }

  return (
    <>
      <header>
        <h1>Login Application</h1>
      </header>

      <main>
        {user ? (
          <div className="form-container">
            <h2>{user.message}</h2>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
            <button onClick={handleLogout}>Log Out</button>
          </div>
        ) : (
          <>
            <nav>
              <button
                className={page === "signin" ? "active" : ""}
                onClick={() => changePage("signin")}
              >
                Sign In
              </button>

              <button
                className={page === "signup" ? "active" : ""}
                onClick={() => changePage("signup")}
              >
                Sign Up
              </button>
            </nav>

            {page === "signup" ? (
              <SignUp onSuccess={handleRegistration} />
            ) : (
              <SignIn
                onLogin={handleLogin}
                notice={notice}
              />
            )}
          </>
        )}
      </main>
    </>
  );
}