import { useState } from "react";

export default function Color() {

  const [red, setred] = useState('')
  const [green, setgreen] = useState('')
  const [blue, setblue] = useState('')

    return (
      <>
        <section className="page">
          <div className="purchase-card">
            <form >
              <label>Red </label><br />
              <input type="range" min={0} max={255} name="red" value={red} onChange={(e) => setred(e.target.value)} /><br />
              <label>Green </label><br />
              <input type="range"  min={0} max={255} name="green" value={green} onChange={(e) => setgreen(e.target.value)} /><br />
              <label>blur </label><br />
              <input type="range"  min={0} max={255} name="blue" value={blue} onChange={(e) => setblue(e.target.value)} /><br />
            </form>
          </div>

          <div className="purchase-card"
          style={{ backgroundColor: `rgb(${red}, ${green}, ${blue})`,height:"180px"}}>
          </div>
          <div className="purchase-card"
          style={{ backgroundImage: `linear-gradient(
              to bottom,
              rgb(${red}, ${green}, ${blue}),
              rgb(${255 - red}, ${255 - green}, ${255 - blue})
            )`,height:'180px'}}>
          </div>
        </section>
      </>
    )
  }