const mongoose = require('mongoose');

const CustomerSchema =  mongoose.Schema( //Schema définit la structure des données dans la BD
    {
        date:{
            type:Date,
        },
        name:{
            type:String,
            required:true
        },
        phone:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true
        }
    }
);

// créer le model(par Mongoose) 
const Customer = mongoose.model('customers', CustomerSchema);
// 'customers' → nom de la collection dans MongoDB & CustomerSchema → structure des données

module.exports =  Customer;