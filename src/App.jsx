import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Profile from "./Profile";
import Overview from "./Overview";
import Pages from "./Pages";
import Departments from "./Departments";
import Setting from "./Setting";
import PurchaseAdd from "./PurchaseAdd";
import AdduserList from "./AdduserList";
import DeptAdd from "./DeptAdd";
import PurchaseRequisition from "./PurchaseRequisition";
import PurchaseOrder from "./PurchaseOrder";
import Addorder from "./Addorder";
import Goods from "./Goods";
import GoodsAdd from "./GoodsAdd";
import PurchaseEntry from "./PurchaseEntry";
import PurchaseEntryAdd from "./PurchaseEntryAdd";
import Vendors from "./Vendors";
import VendorsAdd from "./VendorsAdd";
import Inventory from "./Inventory";
import InventoryAdd from "./InventoryAdd";
import Calculater from "./Calculater";
import './App.css';

function App() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);


  return (
    <BrowserRouter>
      <Navbar />
      <Sidebar />

      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<Overview users={users} setUsers={setUsers} />} />
          <Route path="/AdduserList" element={<AdduserList setUsers={setUsers} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/pages" element={<Pages />} />
          <Route path="/Departments" element={<Departments />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/PurchaseAdd" element={<PurchaseAdd />} />
          <Route path="/DeptAdd" element={<DeptAdd />} />
          <Route path="/PurchaseRequisition" element={<PurchaseRequisition />} />
          <Route path="/PurchaseOrder" element={<PurchaseOrder />} />
          <Route path="/Addorder" element={<Addorder />} />
          <Route path="/Goods" element={<Goods />} />
          <Route path="/GoodsAdd" element={<GoodsAdd />} />
          <Route path="/InventoryAdd" element={<InventoryAdd />} />
          <Route path="/Inventory" element={<Inventory />} />
          <Route path="/VendorsAdd" element={<VendorsAdd />} />
          <Route path="/Vendors" element={<Vendors />} />
          <Route path="/PurchaseEntryAdd" element={<PurchaseEntryAdd />} />
          <Route path="/PurchaseEntry" element={<PurchaseEntry />} />
          <Route path="/Calculater" element={<Calculater />} />
          <Route path="*" element={<h2>404 - Page not found</h2>} />
        </Routes>

        <Outlet />
      </main>
    </BrowserRouter>
  );
}

export default App;
