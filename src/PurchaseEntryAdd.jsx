import { useState } from "react"
export default function PurchaseEntryAdd() {

  const [GRID, setGRID] = useState("");
  const [Vendor, setVendor] = useState("");
  const [Invoice, setInvoice] = useState("");
  const [BilledQty, setBilledQty] = useState("");
  const [Price, setPrice] = useState("");
  const [Payment, setPayment] = useState("");
  const [PurDate, setPurDate] = useState("");

  const [error, seterror] = useState({});

  const validate = () => {
    let newError = {};


    if (!GRID) newError.GRID = "GRID is Required";
    if (!Vendor) newError.Vendor = "Vendor is Required";
    if (!Invoice) newError.Invoice = "Invoice is Required";
    if (!BilledQty) newError.BilledQty = "BilledQty is Required";
    if (!Price) newError.Price = "Price is Required";
    if (!Payment) newError.Payment = "Payment is Required";
    if (!PurDate) newError.PurDate = "PurDate is Required";
    seterror(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit1 = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submit successfully:", { GRID, Vendor, Invoice, PurDate, BilledQty, Payment, Price });
    } else {
      console.log("error");
    }
  };
  return (
    <>
      <section className="page">
        <div className="purchase-card">
          <h2 className="title">Purchase Entry </h2>

          <form className="purchase-form" onSubmit={handleSubmit1}>
            <div className="input-group">
              <label>GRID</label>
              <input name="GRID" type="text" placeholder="Goods Id" onChange={(e) => setGRID(e.target.value)} />
              {error.GRID && <p style={{ color: "red" }}>{error.GRID}</p>}
            </div>

            <div className="input-group">
              <label>Vendor</label>
              <input name="Vendor" type="text" placeholder="Enter Vendor" onChange={(e) => setVendor(e.target.value)} />
              {error.Vendor && <p style={{ color: "red" }}>{error.Vendor}</p>}
            </div>

            <div className="input-group">
              <label>Invoice No</label>
              <input name="Invoice" type="text" placeholder="Enter Invoice No" onChange={(e) => setInvoice(e.target.value)} />
              {error.Invoice && <p style={{ color: "red" }}>{error.Invoice}</p>}
            </div>

            <div className="input-group">
              <label>Billed Qty</label>
              <input name="BilledQty" type="number" placeholder="Enter Qty" onChange={(e) => setBilledQty(e.target.value)} />
              {error.BilledQty && <p style={{ color: "red" }}>{error.BilledQty}</p>}
            </div>

            <div className="input-group">
              <label>Price</label>
              <input name="Price" placeholder="Price" onChange={(e) => setPrice(e.target.value)}></input>
              {error.Price && <p style={{ color: "red" }}>{error.Price}</p>}
            </div>

            <div className="input-group">
              <label> Payment Status	</label>
              <input name="Payment" type="text" placeholder="Payment Status" onChange={(e) => setPayment(e.target.value)} />
              {error.Payment && <p style={{ color: "red" }}>{error.Payment}</p>}
            </div>

            <div className="input-group">
              <label> Pur Date</label>
              <input type="date" name=" PurDate" onChange={(e) => setPurDate(e.target.value)} />
              {error.PurDate && <p style={{ color: "red" }}>{error.PurDate}</p>}
            </div>

            <button className="submit-btn">Add</button>
          </form>
        </div>

      </section>
    </>
  )
}