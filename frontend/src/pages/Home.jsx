import { useEffect, useState } from "react"
import ProudectCart from "../components/ProudectCart"
import { useSearchParams } from 'react-router-dom';

function Home() {
  const [product, setproduct]= useState([])
  const [searchParams, setSearchParams] =  useSearchParams()

  useEffect(getdata, [searchParams])
  function getdata(){
    fetch("http://localhost:5000/api/v1/products?"+searchParams)
    .then(res=> res.json())
    .then(res=> setproduct(res.products))
  }
  
  return (
    <>
        <h1 id="products_heading">Latest Products</h1>
        <section id="products" className="container mt-5">
          <div className="row">
           {product.map((product, index) => <ProudectCart pro={product} index={index} key={index}/>)} 
        </div>
    </section>
    </>
  )
}

export default Home