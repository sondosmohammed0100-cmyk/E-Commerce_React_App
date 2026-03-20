import React, { useEffect } from 'react'
import { useState } from 'react'
export default function Home() {

  let[count,  setCount] = useState(0)
 let increasefun=()=>{
  setCount(count+1)
  console.log(count)
 }
 let decreasefun=()=>{
  setCount(count-1)
  console.log(count)
 }
 useEffect(()=>{
  if(count!=0){
    console.log("updated phase")
  }
 },[count]);
 
  return (
    <>

      <div className='container-fluid p-3 text-center bg-warning'>
        <h1>Home</h1>
        <h2>{count}</h2>
        <button onClick={increasefun} className="btn btn-primary">Increase</button><br></br>
        <button onClick={decreasefun} className="btn btn-danger">Decrease</button>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto quam eaque corporis facere a repellat quod dolor dolorum recusandae ullam. Molestias totam iure consequatur doloribus doloremque quaerat voluptatibus id quasi non inventore? Quis iste pariatur exercitationem asperiores vero, dignissimos ad!</p>

      </div>
    </>
  )
}
