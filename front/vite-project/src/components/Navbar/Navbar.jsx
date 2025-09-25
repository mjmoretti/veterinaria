import Styles from "./Navbar.module.css"
import logo from "../../assets/logo.png"
import {Link, useNavigate} from "react-router-dom"
import Swal from "sweetalert2"
import { UsersContext } from "../../context/UserContext"
import { useContext } from "react"


function Navbar(){

  const {logOutUser}=useContext(UsersContext)
  const navigate = useNavigate()

  const handleLogOut = ()=>{
    Swal.fire({
      icon: "warning",
      title: "Tu sesión fue cerrada con éxito"
    })
    logOutUser()
    
    navigate("/login")
  }
    return (
      <header className={Styles.navbar} >
      <div className={Styles.navbarContainer}>
       
        {<div className={Styles.navbarlogo}>
          <img src={logo} alt="Logo" />
        </div> }
        <nav >
          <ul className={Styles.navbarmenu}>
            <li><Link to="/" className={`${Styles.navLink} ${location.pathname=== "/" ? Styles.active : ""}`}>Home</Link></li>  
            <li><Link to="/agendarTurno" className={`${Styles.navLink} ${location.pathname=== "/agendarTurno" ? Styles.active : ""}`}>Agendar un turno</Link></li> 
            <li><Link to="/misturnos" className={`${Styles.navLink} ${location.pathname=== "/misturnos" ? Styles.active : ""}`}>Turnos</Link></li>
            <li className={Styles.navLink} onClick={handleLogOut}>Logout</li>
            </ul>
        </nav>
      </div>
    </header>
    )
}
export default Navbar