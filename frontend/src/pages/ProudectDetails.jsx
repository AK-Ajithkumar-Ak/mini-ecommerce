import { useState, useEffect } from 'react';
import {useParams} from 'react-router-dom';
import {toast} from 'react-toastify';


function ProudectDetails({cartItems, setCartItems}) {
    let [productdetail, setproductdetail]= useState(null)
    const [qty, setQty] = useState(1);
    let {id}= useParams()

    useEffect(()=>{
        fetch("http://localhost:5000/api/v1/product/"+id)
        .then(res=> res.json())
        .then(res=> setproductdetail(res.product))
    },[])

    
    function addToCart() {
        console.log("cart items",cartItems);
        
        const itemExist = cartItems.find((item) => {
            return item.productdetail._id == productdetail._id
        })

        if (!itemExist) {
            const newItem = {productdetail, qty};
            
            setCartItems((state) => [...state, newItem]);
            toast.success("Cart Item added succesfully!",{
                delay:2,
                // position:"top-left",
                // progress:"1"
            })
        }
    }

    function increaseQty() {
        if (qty <= productdetail.stock) {
            setQty((state) => state + 1);
        }
    }

    function decreaseQty() {
        if (qty > 1) {
            setQty((state) => state - 1);
        }
    }

  return ( productdetail &&
  <> 
    <div className="container container-fluid">
    <div className="row f-flex justify-content-around">
        <div className="col-12 col-lg-5 img-fluid" id="product_image">
            <img src={productdetail.images[0].image} alt="sdf" height="500" width="500" />
        </div>

        <div className="col-12 col-lg-5 mt-5">
            <h3>{productdetail.name}</h3>
            <p id="product_id">Product # {productdetail._id}</p>

            <hr />

            <div className="rating-outer">
                <div className="rating-inner"></div>
            </div>
       
            <hr />

            <p id="product_price">${productdetail.price}</p>
            <div className="stockCounter d-inline">
                <span className="btn btn-danger minus" onClick={decreaseQty}>-</span>

                <input type="number" className="form-control count d-inline" value={qty} readOnly />

                <span className="btn btn-primary plus" onClick={increaseQty}>+</span>
            </div>
             <button onClick={addToCart} disabled={productdetail.stock==0} type="button" id="cart_btn" className="btn btn-primary d-inline ml-4">Add to Cart</button>

            <hr />

            <p>Status: <span id="stock_status" className={productdetail.stock> 0? "text-success": "text-danger"}>{productdetail.stock > 0  ?'In Stock' : 'Out of Stock'}</span></p>

            <hr />

            <h4 className="mt-2">Description:</h4>
            <p>{productdetail.description}</p>
            <hr />
            <p id="product_seller mb-3">Sold by: <strong>{productdetail.seller}</strong></p>
            
            <div className="rating w-50"></div>
                    
        </div>

    </div>

</div>
</>
  )
}

export default ProudectDetails