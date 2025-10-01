import {productModel} from '../model/productmodel.js';


//Get Products API - /api/v1/products?keyword=oppo  keyword=value 
async function getProducts(req, res,) {
    try {

        const query = req.query.keyword?{ name : {  // name is a field 
            $regex: req.query.keyword,  // field
            $options: 'i'   // no case sencitive, all capitaal or small letter
         }}:{}
        const products = await productModel.find(query);
        res.json({
            products
        })

    } catch (error) {
        console.log("error in getProducts controller");
        res.status(500).json({error: error.message })
    }
}


//Get Single Product API - /api/v1/product/:id
async function getSingleProduct(req, res) {
    try {
        const product = await productModel.findById(req.params.id);
        res.json({
            product
        })
    } catch (error) {
        console.log("error in getSingleProduct controller");
        res.status(404).json({error: error.message })
    }
}


export {getProducts, getSingleProduct}