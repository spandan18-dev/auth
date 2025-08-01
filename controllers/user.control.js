import usermodel from '../models/user.model.js'
import {validationResult} from 'express-validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


// Regestation Logic :

const regestor = async (req,res)=>{
    res.render("regestor")
}

const reglogic = async (req,res) =>{
    const {name , email , password}= req.body
    const user = usermodel.find()
    const error = validationResult(req)


    if(!error.isEmpty()){
        return res.status(404).json({
            error:error.array(),
            message:"Failed regestor"
        })
    }


    // Bcrypt saltround
    const saltround = 10;
    const hashpassword = await bcrypt.hash(password,saltround)

    const newuser = new usermodel({
        name:name,
        email:email,
        password:hashpassword
    })

    await newuser.save()
    console.log("Sucess..")

    const token = jwt.sign({
        userid : user._id,
        username : user.username,
    },
    process.env.JWT_KEY
    )
    console.log(token)

    res.cookie("token",token)


    res.redirect('login');
}



// Login logic :

const login =  ((req,res)=>{
    res.render("login")
})

const loginlogic = async(req,res)=>{

// validation error
    const error = validationResult(req)

    if(!error.isEmpty()){
        return res.status (404).json({
            message:"invalid data",
            error:error.array()
        })
    }

    const {password,name}=req.body

// Check user :

try{

    //User name 

    const Checkname = await usermodel.findOne({name : name})
    if(!Checkname){
        res.status(404).json({
            message:"Invalid user name or password"
        })
    }

    // Password 

    const checkpassword = await bcrypt.compare(password,Checkname.password)

    if (!checkpassword){
          res.status(404).json({
            message:"Invalid user name or password"
        })
    }

    // Sucessful :

    res.redirect("/home")

}catch(e){
    res.status(404).json({
        message:"invalid user",
        error : e
    })
}



}

export{
    regestor,
    reglogic,
    login,
    loginlogic
}