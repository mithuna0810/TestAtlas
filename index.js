const dns = require('node:dns');
dns.setServers(['1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json())

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name is required"],
        minLength:[3,"Atleast 3 characters needed in name"]
    },
    age:{
        type:Number,
        required:[true,"Age is required"],
        min:[16,"Age should be Atleast 16"],

    },
    email:{
        type:String,
        unique:[true,"Email already Registered"],
        required:[true,"Please pass Email Id"]
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minLength:[8,"Min 8 characters are required"]
    }
},{timestamps:true})

let userModel = mongoose.model("Users",userSchema,'Users');

app.post("/register",(req,res)=>{
    let body = req.body ;
    userModel.create(body)
    .then(()=>console.log("User Registered"))
    .catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})


const PORT = process.env.port || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Atlas Database Connected');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Atlas connection failed:', err.message);
        process.exitCode = 1;
    });
