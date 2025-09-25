import fotofinal from "../../assets/fotofinal.jpg"
import Styles from "./Home.module.css"

function Home(){
    return (
        
    <div className={Styles.container}>
   
      <main className={Styles.banner}>
        <div className={Styles.textos}>
          <p>Bienvenido a Clínica Veterinaria San Roque.</p>
          <h1>Trabajamos contigo<br />por la salud de tu mascota.</h1>
        </div>
        <img src={fotofinal} alt="Grupo de perros sonriendo" className={Styles.imagenBanner} />
           </main>
    </div>
  

    )
}
export default Home