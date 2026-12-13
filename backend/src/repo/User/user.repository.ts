import {db} from "../../prisma/db"

export const addUser = async (
    name: string,
    email: string,
    password: string,
    username: string,
)=>{
    return await  db.orm.public.User.select("username",'hashed_password',"email","name").create({
        email: email,
        hashed_password: password,
        username: username,
        name: name
    })
}


export const getUserByEmail = async (email:string)=>{
    return await db.orm.public.User.where({email:email}).first();
}
