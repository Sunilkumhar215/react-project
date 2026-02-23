import { useState } from "react"
export default function InventoryAdd() {


  const [Item, setItem] = useState("");
  const [Category, setCategory] = useState("");
  const [StockQty, setStockQty] = useState("");
  const [Reorder, setReorder] = useState("");
  const [ExpiryDate, setRate] = useState("");
  const [error, seterror] = useState({});

  const validate = () => {
    let newError = {};


    if (!Item) newError.Item = "Item is Required";
    if (!Category) newError.Category = "Category is Required";
    if (!StockQty) newError.StockQty = "StockQty is Required";
    if (!Reorder) newError.Reorder = "Reorder is Required";
    if (!ExpiryDate) newError.ExpiryDate = "ExpiryDate is Required";
    seterror(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit1 = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submit successfully:", { Category, StockQty, Item, Reorder, ExpiryDate });
    } else {
      console.log("error");
    }
  };
  return (
    <>
      <section className="page">
        <div className="purchase-card">
          <h2 className="title">Add Inventory</h2>

          <form className="purchase-form" onSubmit={handleSubmit1}>
            <div className="input-group">
              <label> Item Name</label>
              <input name="Item" type="text" placeholder="Enter Item Name" onChange={(e) => setItem(e.target.value)} />
              {error.Item && <p style={{ color: "red" }}>{error.Item}</p>}

            </div>

            <div className="input-group">
              <label> Category</label>
              <select name="Category" onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select Category</option>
                <option>Pharmacy</option>
                <option>Laboratory</option>
                <option>ICU</option>
              </select>
              {error.Category && <p style={{ color: "red" }}>{error.Category}</p>}

            </div>

            <div className="input-group">
              <label> Stock Qty</label>
              <input name=" StockQty" type="text" placeholder="Enter Stock Qty" onChange={(e) => setStockQty(e.target.value)} />
              {error.StockQty && <p style={{ color: "red" }}>{error.StockQty}</p>}

            </div>

            <div className="input-group">
              <label> Reorder Level</label>
              <input name="Reorder" type="text" placeholder="Reorder Level" onChange={(e) => setReorder(e.target.value)} />
              {error.Reorder && <p style={{ color: "red" }}>{error.Reorder}</p>}

            </div>

            <div className="input-group">
              <label>Expiry Date</label>
              <input name="ExpiryDate" type="date" onChange={(e) => setExpiryDate(e.target.value)} />
              {error.ExpiryDate && <p style={{ color: "red" }}>{error.ExpiryDate}</p>}
            </div>


            <button className="submit-btn">Add</button>
          </form>
        </div>

      </section>
    </>
  )
}