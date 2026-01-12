import React, { useState } from 'react'



function About() {
  const [user,setUser] = useState({name: "Sanjar", age: 18, city:"Batken"})
  const [array, setArray] = useState(["Alihan", "Baktybek", "Orozbek"])
  
  function change() {
    setUser({...user, city: "Bishkek"})
  }
  
  function Send() {
    setArray([...array, "Abdynur"])
  }
  
  // function removeFirst() {
  
  // }
  return (
    <div>
      About

      <h3>{user.name}</h3>
      <p>{user.age}</p>
      <strong>{user.city}</strong>
      <button onClick={change}>Add</button>

      <hr />
      {
        array.map((item,index) => (
          <div key={index}>{item}</div>
        ))
      }

      <button onClick={Send}>Send</button>

      {/* <button onClick={re}>remove</button> */}
    </div>
  )
}

export default About
