import React from 'react'
import { useState } from 'react'
export default function About() {
 
  let [name, setName] = useState("sondos");
  let changeName = () => {
    setName("About")
    console.log(name)
  }
  return (
    <>
     <div className='container-fluid p-3 text-center bg-primary text-white'>
        <h1>{name}</h1>
        <button onClick={changeName} className="btn btn-light">change name</button>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto quam eaque corporis facere a repellat quod dolor dolorum recusandae ullam. Molestias totam iure consequatur doloribus doloremque quaerat voluptatibus id quasi non inventore? Quis iste pariatur exercitationem asperiores vero, dignissimos ad!</p>

      </div>
    
    </>
  )
}
