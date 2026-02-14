import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        requied:[true,'Please provide a product name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a product description'],

    },
    thc:{
        type: Number,
        required: [true, 'Please provide the THC content'],
        min:0,
        max:100
    },
    cbd:{
        type: Number,
        required: [true, 'Please provide the THC content'],
        min:0,
        max:100
    },
    price:{
        type: Number,
        required: [true, 'Please provide a product price'],
        min: 0
    },
    image:{
        type: String,
        required: [true, 'Please provide a product image URL']
    },
    effects:{
        type: [String],
        required: [true, 'Please provide the effects of the product']
    },
    usageType:{
        type: String,
        required: [true, 'Please provide the usage type of the product']
    },
    stock:{
        type: Number,
        required: [true, 'Please provide the stock quantity'],
        min: 0
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {timestamps: true})



export default mongoose.model("Product",productSchema)