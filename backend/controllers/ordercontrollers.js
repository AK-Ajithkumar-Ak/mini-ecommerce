import {orderModel} from '../model/ordermodel.js';
import {productModel} from '../model/productmodel.js';


//Create Order - /api/v1/order
async function createOrder(req, res,) {
    try {
    const cartItems = req.body;
    // console.log(cartItems);
    
    let amount= Number(cartItems.reduce((acc, item)=>{
        return (acc+ item.productdetail.price * item.qty) },0)).toFixed(2) // toFixed(2) Decimal point value
    const status = 'pending';
    let order= await orderModel.create({cartItems,amount, status})
    
     // Updating product stock
     cartItems.forEach(async (item)=> {
        const product = await productModel.findById(item.productdetail._id);
        product.stock = product.stock - item.qty;   // reduce the stock after buy
        await product.save();
    })

    res.status(200)
    res.json(order)

    }catch (error) {
    console.log("error in createOrder controller");
        res.status(500).json({error: error.message })    
    }
}


export default createOrder