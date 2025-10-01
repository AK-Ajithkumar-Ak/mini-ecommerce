import { useState } from "react";
import { Link } from "react-router-dom"
import { toast } from "react-toastify";


function Cart({cartItems, setCartItems}) {

    const [complete, setComplete] = useState(false)

    function increaseQty(item) {
        if (item.productdetail.stock == item.qty) {
            return;
        }
        const updatedItems = cartItems.map((i) => {
            if(i.productdetail._id == item.productdetail._id) {
                i.qty++
            }
            return i;
        })
        setCartItems(updatedItems)
    }

    function decreaseQty(item) {
        if (item.qty > 1) {
            const updatedItems = cartItems.map((i) => {
                if(i.productdetail._id == item.productdetail._id) {
                    i.qty--
                }
                return i;
            })
            setCartItems(updatedItems)
        }
    }

    function removeItem(item) {
        const updatedItems = cartItems.filter((i) => {
            if(i.productdetail._id !== item.productdetail._id) {
                return true;
            }
        })
        setCartItems(updatedItems)
    }

    function placeOrderHandler(){
        fetch("http://localhost:5000/api/v1/order",{
            method: "POST",
            headers:{'Content-Type': 'application/json'},
            body: JSON.stringify(cartItems),
        }).then(()=>{
            setCartItems([])
            setComplete(true)
            toast.success("order success!",{
                position:"top-center"
            })
        })
    }
  return (
    <>    
    {cartItems.length>0? 
    <div className="container container-fluid">
    <h2 className="mt-5">Your Cart: <b>{cartItems.length} items</b></h2>
    
    <div className="row d-flex justify-content-between">
        <div className="col-12 col-lg-8">
            {cartItems.map((item, index)=>(
                <>
            <hr />
            <div className="cart-item" key={index}>
                <div className="row">
                    <div className="col-4 col-lg-3">
                        <img src={item.productdetail.images[0].image} alt={item.productdetail.name} height="90" width="115" />
                    </div>

                    <div className="col-5 col-lg-3">
                        <Link to={"/product/"+ item.productdetail._id}> {item.productdetail.name}</Link>
                    </div>


                    <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                        <p id="card_item_price">${item.productdetail.price}</p>
                    </div>

                    <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                        <div className="stockCounter d-inline">
                            <span className="btn btn-danger minus" onClick={()=> decreaseQty(item)}>-</span>
                            <input type="number" className="form-control count d-inline" value={item.qty} readOnly />

                            <span className="btn btn-primary plus" onClick={()=> increaseQty(item)}>+</span>
                        </div>
                    </div>

                    <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                        <i id="delete_cart_item" className="fa fa-trash btn btn-danger" onClick={()=> removeItem(item)}></i>
                    </div>

                </div>
            </div>
            </>
           ))}
        </div>

        <div className="col-12 col-lg-3 my-4">
            <div id="order_summary">
                <h4>Order Summary</h4>
                <hr />
                <p>Subtotal:  <span className="order-summary-values">{cartItems.reduce((acc, i)=> (acc+ i.qty), 0)} (Units)</span></p>
                <p>Est. total: <span className="order-summary-values">${Number(cartItems.reduce((acc, i)=> (acc+ i.productdetail.price * i.qty), 0)).toFixed(2)}</span></p>

                <hr />
                <button id="checkout_btn" className="btn btn-primary btn-block" onClick={placeOrderHandler} >Place Order</button>
            </div>
        </div>
    </div>
</div>
            : (!complete? <h2 className='mt-5'>Your Cart is Empty!</h2>
            :<>
            <h2 className='mt-5'>Order Complete!</h2>
            <p>Your order has been placed succesfully.</p>
            </>
            )}
</>
  )
}

export default Cart