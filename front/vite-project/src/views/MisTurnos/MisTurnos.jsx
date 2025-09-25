import { useEffect, useContext } from "react"
import Turno from "../../components/Navbar/Turno/Turno"
import Styles from "./MisTurnos.module.css"
import { UsersContext } from "../../context/UserContext"


function MisTurnos(){
    const {getUserAppointments, userAppointments} = useContext(UsersContext)

    useEffect( ()=>{
        getUserAppointments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return(
        
        <div className = {Styles.contenedor}>
            <div className= {Styles.contenedorH1}>
                <h1>Mis turnos</h1>
            </div>
            <div className= {Styles.contenedorTurnos}>
                {
                    userAppointments?.length > 0 ? userAppointments.map( (turnos)=>{
                        return  <Turno
                        key = {turnos.id}
                        id = {turnos.id}
                        date = {turnos.date}
                        time = {turnos.time}
                        status={turnos.status}
                        />
                    }) : <h1> NO HAY TURNOS PARA MOSTRAR</h1>
                }
            </div>
        </div>
        
    )
}

export default MisTurnos