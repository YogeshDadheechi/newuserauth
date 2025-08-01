import express from 'express';
import { isFieldEmpty } from './utils/helpers';
import { generate } from 'otp-generator';
import { use } from 'react';

const appRouter = express.Router();
const UsersMap = new Map();

appRouter.post("/register", (req,res)=>{
    const {name,email,password}=req.body;

    if(isFieldEmpty(name) || isFieldEmpty(email) || isFieldEmpty(password)){
        return(
            res.status(401).json({
                message: "Invalid Data Received"
            })
        )
    }

  try{
  const User = addNewUser(name,email,password)

  if(!user){
    return res.status(422).json({message:"Unable to Create User "})
  }
  return  res.status(200).json({user});
  }
  catch(error){

  }

});

const addNewUser = (name,email,password) => {
    const id = crypto.randomUUID();
    const otp = generate(4,{digits:true,lowerCaseAlphabets:false,specialChars:false,upperCaseAlphabets:false})
     const user = {id,name,email,password,isVerified};
     const addedUser =  UsersMap.set(email,user);
     return addedUser.get(email);


}

export default appRouter;