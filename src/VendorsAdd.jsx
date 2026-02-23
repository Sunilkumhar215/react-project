import { useState } from "react"
export default function VendorsAdd() {


  const [Vendor, setVendor] = useState("");
  const [Contact, setContact] = useState("");
  const [Address, setAddress] = useState("");
  const [error, seterror] = useState({});

  const validate = () => {
    let newError = {};


    if (!Contact) newError.Contact = "Contact is Required";
    if (!Vendor) newError.Vendor = "Vendor is Required";
    if (!Address) newError.Address = "Address is Required";
    seterror(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit1 = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submit successfully:", { Contact, Vendor, Address });
    } else {
      console.log("error");
    }
  };
  return (
    <>
      <section className="page">
        <div className="purchase-card">
          <h2 className="title">Vendor</h2>

          <form className="purchase-form" onSubmit={handleSubmit1}>
            <div className="input-group">
              <label>Vendor Name</label>
              <input name="Vendor" type="text" placeholder="Enter Vendor Name" onChange={(e) => setVendor(e.target.value)} />
              {error.Vendor && <p style={{ color: "red" }}>{error.Vendor}</p>}
            </div>

            <div className="input-group">
              <label>Contact</label>
              <input name="Contact" type="tel" placeholder="Enter Contact" onChange={(e) => setContact(e.target.value)} />
              {error.Contact && <p style={{ color: "red" }}>{error.Contact}</p>}
            </div>

            <div className="input-group">
              <label> Address</label>
              <input name="Address" type="text" placeholder="Enter Address" onChange={(e) => setAddress(e.target.value)} />
              {error.Address && <p style={{ color: "red" }}>{error.Address}</p>}
            </div>
            <button className="submit-btn">Add</button>
          </form>
        </div>

      </section>
    </>
  )
}