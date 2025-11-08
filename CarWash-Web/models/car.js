const mongoose = require("mongoose");


main().then(()=>{console.log("Connection Successfully")}).catch((err)=>{console.log(err)});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/DemoProject");
}

const carSchema = mongoose.Schema({
    name : String,
    color : String,
    price : Number,
    image : String,
    description : String
})

module.exports = mongoose.model("car" , carSchema);