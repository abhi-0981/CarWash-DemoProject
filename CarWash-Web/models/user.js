const mongoose = require("mongoose");

main().then(()=>{console.log("Connection Successfully")}).catch((err)=>{console.log(err)});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/DemoProject");
}

const userSchema = mongoose.Schema({
    username : String,
    email : String,
    password : String,
    age : Number
})

module.exports = mongoose.model("user" , userSchema);