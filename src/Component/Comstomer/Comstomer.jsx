import React, { use, useState } from "react";
import Product from "../Help/product";

export default function Products() {
  // let products = [
  //   { id: 1, name: "product1", price: 100,onsale:true },
  //   { id: 2, name: "product2", price: 200 ,onsale:false},
  //   { id: 3, name: "product3", price: 300 ,onsale:true},
  //   { id: 4, name: "product4", price: 400 ,onsale:false},
  //   { id: 5, name: "product5", price: 500 ,onsale:true},
  // ];
  let[products,setProducts]=useState([
    { id: 1, name: "product1", price: 100,onsale:true },
    { id: 2, name: "product2", price: 200 ,onsale:false},
    { id: 3, name: "product3", price: 300 ,onsale:true},
    { id: 4, name: "product4", price: 400 ,onsale:false},
    { id: 5, name: "product5", price: 500 ,onsale:true},

  ])


  let updatePro=(currentProd)=>{
    currentProd.price+=100
    //shallow copy
    setProducts([...products])
    
  }
  let deletePro=(currentProd)=>{
    console.log(currentProd)
    let currentIndex=products.indexOf(currentProd)
    products.splice(currentIndex,1)
  //shallow copy
    setProducts([...products])

  }
  return (
    <>
      <div className="container-fluid p-3 text-center bg-info mb-3">
        <h1>Products</h1>

        <div className="row">
          {products.map((product1,index) => (
            <Product key={index} productInfo={product1} updatePro={updatePro} deletePro={deletePro} />
          ))}
        </div>
      </div>
    </>
  );
}
