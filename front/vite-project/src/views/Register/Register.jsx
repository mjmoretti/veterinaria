import { useFormik } from "formik";
import { registerFormValidates } from "../../helpers/validate";
import Styles from "./Register.module.css";
import Swal from "sweetalert2";
import {Link} from "react-router-dom"
import {useContext} from "react"
import { UsersContext } from "../../context/UserContext";

function Register() {
  const {registerUser} = useContext(UsersContext)
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      birthdate: "",
      nDni: "",
      username: "",
      password: "",
    },
    validate: registerFormValidates,
    initialErrors: {
      name: "El nombre es requerido",
      email: "El correo es requerido",
      birthdate: "La fecha de nacimiento es requerida",
      nDni: "El DNI es requerido",
      username: "El usuario es requerido",
      password: "La contraseña es requerida",
    },
    onSubmit: async (values) => {
      try{
          await registerUser(values)
          Swal.fire({
              icon: "success",
              title: "Usuario registrado con éxito",
            });
} catch (err) {

          if (err.response.data.msg.includes("username")) {
            Swal.fire({
              icon: "error",
              title: `Ya existe usuario con el username: ${formik.values.username}`,
              text: "Intentelo con otro username",
            });
          }
          if (err.response.data.msg.includes("email")) {
            Swal.fire({
              icon: "error",
              title: `Ya existe usuario con el email: ${formik.values.email}`,
              text: "Intentelo con otro email",
            });
          }
          if (err.response.data.msg.includes("nDni")) {
            Swal.fire({
              icon: "error",
              title: `Ya existe usuario con el DNI: ${formik.values.nDni}`,
              text: "Intentelo con otro DNI",
            });
          }
        }
    },
  });
  return (
    <form className={Styles.formContainer} onSubmit={formik.handleSubmit}>
      <h2 className={Styles.formTitle}>FORMULARIO DE REGISTRO</h2>

      <div className={Styles.formGroup}>
        <label className={Styles.formLabel}>Nombre</label>
        <input
          className={Styles.formInput}
          type="text"
          name="name"
          placeholder="Tu nombre"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
        />
        {formik.errors.name && formik.errors.name ? (
          <label className={Styles.errorLabel}>{formik.errors.name}</label>
        ) : null}
      </div>

      <div className={Styles.formGroup}>
        <label className={Styles.formLabel}>Correo</label>
        <input
          className={Styles.formInput}
          type="text"
          name="email"
          placeholder="mail@mail.com"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.errors.email && formik.errors.email ? (
          <label className={Styles.errorLabel}>{formik.errors.email}</label>
        ) : null}
      </div>

      <div className={Styles.formGroup}>
        <label className={Styles.formLabel}>Fecha de Nacimiento</label>
        <input
          className={Styles.formInput}
          type="date"
          name="birthdate"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.birthdate}
        />
        {formik.errors.birthdate && formik.errors.birthdate ? (
          <label className={Styles.errorLabel}>{formik.errors.birthdate}</label>
        ) : null}
      </div>

      <div className={Styles.formGroup}>
        <label className={Styles.formLabel}>DNI</label>
        <input
          className={Styles.formInput}
          type="text"
          name="nDni"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.nDni}
        />
        {formik.errors.nDni && formik.errors.nDni ? (
          <label className={Styles.errorLabel}>{formik.errors.nDni}</label>
        ) : null}
      </div>

      <div className={Styles.formGroup}>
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
          <label className={Styles.errorLabel}>{formik.errors.username}</label>
        ) : null}
      </div>
      <div className={Styles.formGroup}>
        <label className={Styles.formLabel}>Contraseña</label>
        <input
          className={Styles.formInput}
          type="password"
          name="password"
          placeholder="********"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
        />
        {formik.errors.password && formik.errors.password ? (
          <label className={Styles.errorLabel}>{formik.errors.password}</label>
        ) : null}
      </div>
      <button
        className={Styles.formButton}
        type="submit"
        disabled={
          Object.keys(formik.errors).length > 0 ||
          !formik.values.name ||
          !formik.values.email ||
          !formik.values.birthdate ||
          !formik.values.nDni ||
          !formik.values.username ||
          !formik.values.password
        }
      >
        Submit
      </button>
      <br/>
      <label>
        Ya tienes una cuenta? <Link to= "/login">Login</Link>
      </label>  
    </form>
  );
}

export default Register;
