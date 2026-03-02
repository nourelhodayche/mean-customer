const express = require('express'); //important the Express framework into our project

const cors = require('cors');

const mongoose = require('mongoose');

require('dotenv').config();

const app = express(); //create the express app (server)

const PORT = 3000; //port where our server will run

//enable cors
app.use(cors()); //our app will be accessible anywhere 

//enable the json parser
app.use(express.json()); //parse the body of the request into json or when we send the the response it's sent as json

//route to customer API
const customerRoutes = require("./routes/customers")

//use the routes
app.use("/api/customers",customerRoutes); //all the routes defined in customerRoutes will be prefixed with /api/customers 

app.get('/',(req,res)=>{
    res.send("Welcome to Customers API !")
})

app.listen(PORT, (error)=> {
    if (!error){
        console.log("Server is sucessfully listening at port :",PORT);
    }else{
        console.error("An error occured:",error);
    }
})


main().catch((error)=> console.error(error));

async function main(){
    //prepare the connection to the database
    const connectionString = process.env.MONGODB_URI;
    await mongoose.connect(connectionString)
    mongoose.set('strictQuery',true)
}