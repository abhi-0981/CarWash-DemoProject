const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cookieparser = require("cookie-parser");
const methodoverride = require("method-override");
const userModel = require("./models/user");
const carModel = require("./models/car");

const app = express();

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended : true}));
app.use(cookieparser());
app.use(express.static(path.join(__dirname , "public")));
app.use(express.json());



app.get("/" , (req,res)=>{
   res.render("index", { error: null, success: null });
});


app.post("/create" , async(req,res)=>{
    let {username , email,age,password} = req.body;

    let user = await userModel.findOne({email})

    if(user){
         return res.render("index", { error: "Account already exists. Please log in.", success: null })
    }else{
         bcrypt.genSalt(10 , (err , salt)=>{
        bcrypt.hash(password , salt ,  async(err , hash)=>{
             const newuser = await userModel.create({
                username,
                email,
                age,
                password : hash
            })

            let token = jwt.sign({email} , "demoSecrate" , {expiresIn : "2h"})
            res.cookie("token" , token);
            // res.redirect("/login")
             res.render("index", { success: "Account created successfully!", error: null });
        })
    })
    }

   
})

app.get("/login", (req, res) => {
  res.render("login", { error: null });
});




app.post("/login" , async(req,res)=>{
    let {email , password} = req.body;

    let user = await userModel.findOne({email});

    if(!user){
        return res.render("login", { error: "Account not found. Phle Account Bana." });
    }else{
        bcrypt.compare(password , user.password, (err , result)=>{
            if(result){
                console.log("result" , result)
                let token = jwt.sign({email} , "demoSecrate" , {expiresIn : "2h"});
            res.cookie("token" , token);
            // res.send("You Logged In")
            res.redirect('/home')
            }else{
                res.render("login", { error: "Invalid email or password." });
            }
        })
    }
})

app.get("/home" , checkAuth, (req,res)=>{
    res.render("home");
})

app.get("/Addlisting" ,checkAuth, (req,res)=>{
    res.render("listing");
});

app.post("/listing" , async(req,res)=>{
    let {name , color , price , image , description} = req.body;

    let NewCar = await carModel.create({
        name,
        color,
        price,
        image,
        description
    })

    res.redirect("/home")

    console.log(NewCar)
})

app.get("/AllListing" ,checkAuth, async(req,res)=>{
    let cars = await carModel.find()
    console.log(cars)
    res.render("alllisting" , {cars})
})

app.get("/logout" , (req,res)=>{
    res.cookie("token" , "");
    res.redirect("/login")
})

function checkAuth(req, res, next) {
  try {
    jwt.verify(req.cookies.token, "demoSecrate");
    next();
  } catch (err) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
}




app.listen(8080 , ()=>{
    console.log("This Port Listen On 8080");
})