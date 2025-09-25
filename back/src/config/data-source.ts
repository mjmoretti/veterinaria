import { DataSource, Repository } from "typeorm";
import { DB_DROP, DB_HOST, DB_LOGGING, DB_NAME, DB_PASSWORD, DB_PORT, DB_SYNCHRONIZE, DB_USERNAME } from "./envs";
import { User } from "../entities/User.entity";
import { Credential } from "../entities/Credential.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USERNAME,
  password: DB_PASSWORD,
  database: DB_NAME,
  entities: ["src/entities/**/*.ts"],
  synchronize: DB_SYNCHRONIZE,
  dropSchema: DB_DROP,
  logging: DB_LOGGING,
});
 
export const UserModel: Repository<User> = AppDataSource.getRepository(User) //hago una fc para encerrar el repositorio(Repository<Entity>) de user
export const CredentialModel: Repository<Credential> = AppDataSource.getRepository(Credential)