import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Contact() {
  let [users, setUser] = useState([])
  let getUsers = async () => {
    let response = await axios.get("https://jsonplaceholder.typicode.com/users")
    setUser(response?.data)
  }
  useEffect(() => {
    try{

      getUsers()// mounting
    }
    catch(err){
      console.log("error occure")
    }
  }, [])

  return (
    <>
      <div className='container-fluid p-3 text-center bg-primary'>
        <h1>Contact</h1>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">id</th>
              <th scope="col">name</th>
              <th scope="col">userName</th>
              <th scope="col">email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr>
                <th scope="row">{user?.id}</th>
                <td>{user?.name}</td>
                <td>{user?.username}</td>
                <td>{user?.email}</td>
              </tr>
            ))}


          </tbody>
        </table>




        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto quam eaque corporis facere a repellat quod dolor dolorum recusandae ullam. Molestias totam iure consequatur doloribus doloremque quaerat voluptatibus id quasi non inventore? Quis iste pariatur exercitationem asperiores vero, dignissimos ad!</p>

      </div>
    </>
  )
}
