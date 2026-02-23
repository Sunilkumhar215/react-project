import { useState } from "react";
// export default function calculater() {
//     const [add, setadd] = useState('');

//     const handleClick=(value)=>{
//       setadd(add+value)
//     }
    
//     const handleclear=()=>{
//       setadd("")
//     }

//     const handelEqual=()=>{
      
//     }
//     return (
//         <>
//             <div className="card">
//                 <h1>Calculater</h1>
//                 <div className="purchase-form" >
//                     <div className="purchase-card">
//                         <div className="input-group">
//                             <input value={add} ></input>
//                         </div>
//                         <div>
//                             <button className="submit-btn2" onClick={handleclear}>C</button>
//                             <button className="submit-btn2">D</button>
//                             <button className="submit-btn2"onClick={()=>handleClick("%")}>%</button>
//                             <button className="submit-btn2"onClick={()=>handleClick("/")}>/</button>
//                         </div>
//                         <div><button className="submit-btn1"onClick={()=>handleClick("7")} >7</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("8")}>8</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("9")}>9</button>
//                             <button className="submit-btn2"onClick={()=>handleClick("*")}>*</button>
//                         </div>
//                         <div><button className="submit-btn1"onClick={()=>handleClick("4")}>4</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("5")}>5</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("6")}>6</button>
//                             <button className="submit-btn2"onClick={()=>handleClick("-")}>-</button>
//                         </div>
//                         <div><button className="submit-btn1"onClick={()=>handleClick("1")}>1</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("2")}>2</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("3")}>3</button>
//                             <button className="submit-btn2"onClick={()=>handleClick("+")}>+</button>
//                         </div>
//                         <div><button className="submit-btn1"onClick={()=>handleClick("0")}>0</button>
//                             <button className="submit-btn1"onClick={()=>handleClick("00")}>00</button>
//                             <button className="submit-btn1"onClick={()=>handleClick(".")}>.</button>
//                             <button className="submit-btn3" onClick={handelEqual}>=</button>
//                         </div>
//                     </div></div>

//             </div>
//         </>
//     )
// }
export default function Calculater() {
 
  const [add, setAdd] = useState("");

  const handleClick = (value) => {
    setAdd(add + value);
  };

  const clearAll = () => {
    setAdd("");
  };

  const deleteLast = () => {
    setAdd(add.slice(0, -1));
  };

  const calculate = () => {
    try {
      setAdd(eval(add).toString());
    } catch {
      setAdd("Error");
    }
  };

  return (
    <>
      <div className="card">
        <h1>Calculater</h1>

        <div className="purchase-form">
          <div className="purchase-card">

            <div className="input-group">
              <input value={add} readOnly style={{fontSize:'25px'}} />
            </div>

            <div>
              <button className="submit-btn2" onClick={clearAll}>C</button>
              <button className="submit-btn2" onClick={deleteLast}>D</button>
              <button className="submit-btn2" onClick={() => handleClick("%")}>%</button>
              <button className="submit-btn2" onClick={() => handleClick("/")}>/</button>
            </div>

            <div>
              <button className="submit-btn1" onClick={() => handleClick("7")}>7</button>
              <button className="submit-btn1" onClick={() => handleClick("8")}>8</button>
              <button className="submit-btn1" onClick={() => handleClick("9")}>9</button>
              <button className="submit-btn2" onClick={() => handleClick("*")}>*</button>
            </div>

            <div>
              <button className="submit-btn1" onClick={() => handleClick("4")}>4</button>
              <button className="submit-btn1" onClick={() => handleClick("5")}>5</button>
              <button className="submit-btn1" onClick={() => handleClick("6")}>6</button>
              <button className="submit-btn2" onClick={() => handleClick("-")}>-</button>
            </div>

            <div>
              <button className="submit-btn1" onClick={() => handleClick("1")}>1</button>
              <button className="submit-btn1" onClick={() => handleClick("2")}>2</button>
              <button className="submit-btn1" onClick={() => handleClick("3")}>3</button>
              <button className="submit-btn2" onClick={() => handleClick("+")}>+</button>
            </div>

            <div>
              <button className="submit-btn1" onClick={() => handleClick("0")}>0</button>
              <button className="submit-btn1" onClick={() => handleClick("00")}>00</button>
              <button className="submit-btn1" onClick={() => handleClick(".")}>.</button>
              <button className="submit-btn3" onClick={calculate}>=</button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
