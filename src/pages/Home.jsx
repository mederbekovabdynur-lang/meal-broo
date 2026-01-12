// import React, { useState } from "react"
// function Home() {
//     const [text, setText] = useState("Aizada")
//     const [count, setCount] = useState(3)
//     const [title, setTitle] = useState()
//     const [pop, setPop] = useState("")
//     const [lol, setLol] = useState("")
//     const [active, setActive] = useState(false)

//     function box() {
//         setCount(count + 1)
//     }

    

   



//   return (
//     <div className="container">
//       Home <br />
//       {/* <h3>{text}</h3>
//       <button onClick={()=> setText("Elvira") }>Send</button>
//       <button onClick={()=> setText("Symbat")}>CTRL Z</button>
//       <p>{count}</p>
//       <button onClick={box}>Add</button> <br /> */}
//       <input style={{border: "3px solid blue", outline: "none", fontSize: "20px"}} type="text" onChange={(e) => setTitle(e.target.value)} />
//       <button onClick={title}>Click</button>
//       <h4>{title}</h4> <br />
//       <input style={{border: "3px solid blue", outline: "none", fontSize: "20px"}} type="text" onChange={(e) => setPop(e.target.value)}  value={pop} />
//       <input style={{border: "3px solid blue", outline: "none", fontSize: "20px"}} type="text" onChange={(e) => setLol(e.target.value)}  value={lol} />


//       <div className="flex">
//         <div style={{width: "150px", height: "120px", backgroundColor: title}}></div>
//       <div style={{width: "150px", height: "120px", backgroundColor: pop}}></div>
//       <div style={{width: "150px", height: "120px", backgroundColor: lol}}></div>
//       </div>
//       {active && <div className='block'></div>}
//       <button onClick={()=> setActive(true)}>Open</button>
//       {/* <button onClick={()=> setActive(false)}>Close</button> */}
//     </div>
//   )
// }

// export default Home
import React, { useState } from "react";

function Home() {
  const [input, setInput] = useState("");
  const [colors, setColors] = useState(["", "", ""]);

  function handleClick() {
    const [index, color] = input.split(".");
    const blockNumber = parseInt(index);

    if (blockNumber >= 1 && blockNumber <= 3 && color) {
      const newColors = [...colors];
      newColors[blockNumber - 1] = color.trim();
      setColors(newColors);
      setInput("");
    }
  }

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h2>Home</h2>

      <input
        style={{
          border: "3px solid blue",
          outline: "none",
          fontSize: "20px",
          marginRight: "10px",
        }}
        type="text"
        onChange={(e) => setInput(e.target.value)}
        value={input}
      />
      <button onClick={handleClick}>Click</button>

      <div
        className="flex"
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            width: "150px",
            height: "120px",
            backgroundColor: colors[0],
            border: "2px solid black",
          }}
        ></div>
        <div
          style={{
            width: "150px",
            height: "120px",
            backgroundColor: colors[1],
            border: "2px solid black",
          }}
        ></div>
        <div
          style={{
            width: "150px",
            height: "120px",
            backgroundColor: colors[2],
            border: "2px solid black",
          }}
        ></div>
      </div>
    </div>
  );
}

export default Home;
