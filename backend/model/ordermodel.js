import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
    cartItems: Array,
    amount: String,
    status: String,
},{timestamps: true, versionKey: false})

const orderModel = mongoose.model('Order', orderSchema);

export {orderModel};