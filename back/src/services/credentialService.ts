import { EntityManager } from "typeorm";

import { Credential } from "../entities/Credential.entity";

import { CredentialModel } from "../config/data-source";


const crypPass= async (text: string): Promise<string> =>{
    const encoder = new TextEncoder()
    const data = encoder.encode(text)
    const hash = await crypto.subtle.digest("SHA-256", data)
    const hashArray = Array.from(new Uint8Array(hash))
    const hashHex = hashArray.map(b=>b.toString(16).padStart(2,"0")).join("")
    return hashHex
}

// const checkUserExist: (username: string)=> void = (username: string): void => {
//     const userNameFound: ICredential | undefined = credentials.find (cred => cred.username===username)
//     if(userNameFound) throw new Error(`El usuario con username: ${username} ya existe, intente con otro username`)
// }

export const createCredential = async(EntityManager: EntityManager, username: string, password: string): Promise<Credential | undefined> =>{
        const passCript = await crypPass(password)
        const newCredential = EntityManager.create( Credential,{
            username: username,
            password: passCript
        })
        await EntityManager.save(newCredential)
        return newCredential
  }

export const loginUser = async (username: string, password: string): Promise <number | undefined> =>{
    const cripPass = await crypPass (password)
const credentialFound = await CredentialModel.findOne({
    where: {username}
})
    if(credentialFound?.password===cripPass) return credentialFound.id
    throw new Error(`Credenciales incorrectas`)
}