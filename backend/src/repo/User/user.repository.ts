import {db} from "../../prisma/db";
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
    return await db.orm.public.User.where({email:email})
        .select("id","name","email","username","createdAt").first();
}

export const getUserByUsername = async (username:string)=>{
    return await db.orm.public.User.where({username:username})
        .select("id","name","email","username","createdAt").first();
};


export const getpasswordByEmail = async (email:string)=>{
     return await db.orm.public.User.where(
         {email:email}
    )
    .select("id","email","username","hashed_password").first();

};

export const getUserById = async (Id:number)=>{
    return await db.orm.public.User.where({id:Id})
        .select("id","name","email","username","createdAt").first();
}