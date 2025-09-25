import Styles from "./Turno.module.css"
import { useContext} from "react"
import { UsersContext } from "../../../context/UserContext"
import Swal from "sweetalert2"


function Turno({id, date, time, status}){

    const {cancelUserApp} = useContext(UsersContext)

    const handleCancel = async ()=>{
        try {
            await cancelUserApp(id)
            Swal.fire({
                icon:"warning",
                color: "red",
                title: "Turno cancelado exitosamente"
            })
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error al cancelar el turno. Intentelo nuevamente"
            })
            
        }

    }
    return(
<div className={Styles.cardturno} >
<div className={Styles.cardheader}>
    <h3 className={Styles.cardheaderh3}>Turno #{id}</h3>
    <span className={status === "active" ? Styles.status : Styles.status}>{status}</span>
</div>
<div className = {Styles.cardbody}>
    <p><strong>Fecha:</strong> <span>{date}</span></p>
    <p><strong>Hora:</strong> <span>{time}</span></p>
</div>
<button className={`${Styles.cancelButton} ${status === "cancelled" ? Styles.disabled : ""}`}
onClick ={handleCancel}
disabled = {status === "cancelled"}
>
    Cancelar Turno
</button>
</div>
    )
}

export default Turno