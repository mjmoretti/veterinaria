import Home from "./views/home/Home";
import MisTurnos from "./views/MisTurnos/MisTurnos";
import Navbar from "./components/Navbar/Navbar";
import Login from "./views/Login/Login";
import Register from "./views/Register/Register";
import { useState, useEffect, useContext } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import NotFound from "./components/Navbar/NotFound/NotFound";
import { UsersContext } from "./context/UserContext";
import AgendarTurno from "./views/AgendarTurno/AgendarTurno"

function App() {
  const {isLogged} = useContext(UsersContext)
  const [isNotFound, setIsNotFound] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const validRoutes = ["/", "/login", "/register", "/misturnos", "/agendarTurno"]
    if(!validRoutes.includes(location.pathname)) setIsNotFound(true)
    else setIsNotFound(false)
    if (
      !isLogged &&
      location.pathname !== "/login" &&
      location.pathname !== "/register"
    )
      navigate("/login");
    if (
      (isLogged && location.pathname === "/login") ||
      (isLogged && location.pathname === "/register")
    )
      navigate("/");
  }, [isLogged, navigate]);
  return (
    <>
      {!isLogged ? (
        <main>
          <Routes>
            <Route
              path="/login"element={<Login/>}
            />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      ) : (
        <>
          {!isNotFound && (
            <header>
              <Navbar/>
            </header>
          )}

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/misTurnos" element={<MisTurnos />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/agendarTurno" element={<AgendarTurno/>} />
            </Routes>
          </main>
        </>
      )}
    </>
  );
}

export default App;
