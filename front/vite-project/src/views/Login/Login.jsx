import {useFormik} from "formik"
import { loginFormValidates } from "../../helpers/validate"
import Styles from "./Login.module.css"
import Swal from "sweetalert2"
import {Link} from "react-router-dom"
import {useContext} from "react"
import { UsersContext } from "../../context/UserContext";


function Login(){
    const {loginUser} = useContext(UsersContext)
const formik = useFormik({
    initialValues: {
        username: "",
        password: ""
    },
    validate: loginFormValidates,
    initialErrors: {
        username: "El usuario es requerido",
        password: "La contraseña es requerida"
    },
    onSubmit:(values)=> {
loginUser(values)
.then((res)=>{
    if(res.status===200){
        Swal.fire({
            icon: "success",
            title: "Usuario logueado con éxito"
        })
    }
    
})
.catch(err =>{
    if(err.status===400){
        Swal.fire({
            icon:"error",
            title:`${err.response.data.msg}`,
            text:"Intentelo nuevamente"
        })
    }
})
    }
})
return(
<form className= {Styles.formContainer} onSubmit={formik.handleSubmit}>
    <h2 className= {Styles.formTitle}>FORMULARIO DE LOGIN</h2>

    <div className= {Styles.formGroup}>
        <label className={Styles.formLabel}>Usuario</label>
        <input
        className={Styles.formInput}
        type="text"
        name="username"
        placeholder="Tu nombre de usuario"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.username} 
        />
        {formik.errors.username && formik.errors.username ? (
            <label className= {Styles.errorLabel}>{formik.errors.username}</label>
        ): null}
    </div>
<div className={Styles.formGroup}>
    <label className={Styles.formLabel}>Contraseña</label>
    <input 
    className= {Styles.formInput}
    type="password"
    name="password"
    placeholder="********"
    onChange={formik.handleChange}
    onBlur={formik.handleBlur}
    value={formik.values.password}
    />
    {formik.errors.password && formik.errors.password ? (
            <label className= { Styles.errorLabel}>{formik.errors.password}</label>
        ): null}
</div>
<button className= {Styles.formButton}
type="submit"
disabled ={
    Object.keys(formik.errors).length > 0 || 
    !formik.values.username ||
    !formik.values.password
}
>
    Submit
</button>
<br/>
<label>
    Aún no tenés una cuenta? <Link to = "/register">Registrate</Link>
</label>
</form>
)
}

 export default Login