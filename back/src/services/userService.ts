
import { userRegisterDTO } from "../DTO/userDTO";
import { Credential } from "../entities/Credential.entity";
import { User } from "../entities/User.entity";
import { createCredential } from "./credentialService";
import { AppDataSource, UserModel } from "../config/data-source";




export const registerUserService = async (user: userRegisterDTO): Promise<User> => {

const resultadoTrans = AppDataSource.transaction(async (EntityManager)=>{
const credential: Credential| undefined = await createCredential(
    EntityManager,
    user.username,
    user.password
  );
const newUser: User= EntityManager.create( User,{
 
    birthdate: new Date(user.birthdate),
    email: user.email,
    name: user.name,
    nDni: user.nDni,
    credential: credential,
  });
     return await EntityManager.save(newUser)
  })
  
  return resultadoTrans
  
};

export const getUserService = async (): Promise <User[]> => {
  return await UserModel.find()
};

export const getUserByIdService = async (id: number): Promise<User> => {
  const userFound: User | null = await UserModel.findOne({
    where: {
      id:id
    },
    relations: ["appointments"]
  })
  if (!userFound) throw new Error(`Usuario con id ${id}no encontrado`);
  return userFound
};
