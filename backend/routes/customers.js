const express = require('express');

const router = express.Router();

const Customer = require("../models/Customer");

// GET all customers : list 
router.get('/',async(req,res)=>{
    try{
        const customers = await Customer.find(); //le model Customer contient la methode find fournit par Mongoose 
        res.status(200).json(customers);
    }
    catch(error){
        res.status(500).json({message:"An error occurred", error:error});
    }
});

// GET by id
router.get('/:id',async(req,res)=>{
    try{
        const id= req.params.id;
        const customer = await Customer.findOne({_id:id}); 
        res.status(200).json(customer);

    }
    catch(error){
        res.status(500).json({message:"An error occurred", error:error});
    }
});

//POST: create new customer
router.post('/',async(req,res)=>{
    try{

        console.log("body received : ", req.body);
        const customer = new Customer(req.body);
        const savedCustomer = await customer.save();
        res.status(200).json(savedCustomer);
    }
    catch(error){
        console.error("Error occured ",error);
        res.status(500).json({message:"An error occurred", error:error});
    }
});

// PUT : update
router.put('/:id',async(req,res)=>{
    try{
        const id = req.params.id;
        const customer = req.body
        const updatedCustomer = await Customer.findOneAndUpdate(
            {
                _id:id
            },
            {
                $set:customer  // $set : Remplace seulement les champs fournis
            },
            {
                new:true // true → retourne le document après modificationfalse et (default) → retourne l’ancien document 
            }
        );
        res.status(200).json(updatedCustomer);
    }
    catch(error){
        res.status(500).json({message:"An error occurred", error:error});
    }
});

// DELETE
router.delete('/:id',async(req,res)=>{
    try{
        const id = req.params.id;
        const customer = req.body
        const deletedCustomer = await Customer.deleteOne(
            {
                _id:id
            },          
        );
        res.status(200).json(deletedCustomer);
    }
    catch(error){
        res.status(500).json({message:"An error occurred", error:error});
    }
});

module.exports = router;