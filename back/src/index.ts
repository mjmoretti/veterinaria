import server from "./server";
import { PORT } from "./config/envs";
import "reflect-metadata"
import { AppDataSource } from "./config/data-source";

AppDataSource.initialize()
.then (() => {
  console.log("Conexión a la BD exitosa")
server.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
});
} ) 
.catch(err => console.log(err))

