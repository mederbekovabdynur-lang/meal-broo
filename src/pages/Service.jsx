import React, { useState } from 'react'

function Service() {
  const [product, setProduct] = useState([
    {
      title: "Mashina",
      price: "150$",
      color: "Black",
      image: "https://images.unsplash.com/photo-1522635922534-827978bf2a2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG9va2luZyUyMGJhY2t8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000",
      id: 1,
      brand: "iphone"
    }
    
  ])

  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [color, setColor] = useState("")
  const [image, setImage] = useState("")
  const [brand, setBrand] = useState("")


  function addProduct() {
    let newProduct = { id: product.length + 1, title: title, price: price, color: color, image: image, brand: brand}

    setProduct([...product, newProduct])
    setTitle("")
    setPrice("")
    setColor("")
    setImage("")
    setBrand("")
  }
  return (
    <div className='bot'>
      Service <br />
      <div className='inputs'>
        <input type="text" 
      placeholder='image'
      value={image}
      onChange={(e) => setImage(e.target.value)}/> <br />
      <input
        type="text"
        placeholder='title'
        value={title}
        onChange={(e) => setTitle(e.target.value)} /> <br />
      <input
        type="number"
        placeholder='price'
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      /> <br />
      <input
        type="text"
        placeholder='color'
        value={color}
        onChange={(e) => setColor(e.target.value)}
      /><br />
      <input
        type="text"
        placeholder='brand'
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      />
      </div>
      {/* <input type="text" placeholder='title' /> <br /> */}
      <button className='button' onClick={addProduct}>Click</button>
    <br />
    <br />
    <br />
      {
        product.map((item) => (
          <div className='flex' key={item.id}>
            <div className='cards'>
              <div className='card'>
                <img src={item.image} alt="" />
                <div className='type'>
                  <h1>{item.title}</h1>
                <h2>{item.price}</h2>
                </div>
                <div className='blcok'>
                  <p>{item.color}</p>
                  <h2>{item.brand}</h2>
                </div>
              </div>
            </div>
          </div>
        ))
      } 
    </div>
  )
}

export default Service
