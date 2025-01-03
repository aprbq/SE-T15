import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../src/page/login/Login";
import Layout from "../src/components/Layout";
import PageCount from "./page/Count/Count";
import DashboardLocation from "./page/location/dashboardlocation";
import TableLocation from "./page/location/tablelocation";
import Supplier from "./page/supplier/supplier";
import SupplierCreate from "./page/supplier/suppliercreate";
import SupplierEdit from "./page/supplier/supplieredit";
import Warehouse from "./page/warehouse/warehouse"
import PageWarehouseCreate from "./page/warehouse/createWarehouse";
import PageWarehouseEdit from "./page/warehouse/editWarehouse";
import OrderMain from './page/order/OrderMain';
import  NewOrderMain  from './page/order/NewOrderMain';
import Product from './page/Product/ProductUI'
import Transaction from './page/Transaction/transaction'

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/" element={<Layout />}>
          <Route path="/count" element={<PageCount />} />
          <Route path="DashboardLocation" element={<DashboardLocation />} />
          <Route path="/TableLocation/:warehouseID" element={<TableLocation />} />
          <Route path="Supplier" element={<Supplier />} />
          <Route path="SupplierCreate" element={<SupplierCreate />} />
          <Route path="SupplierEdit/:id" element={<SupplierEdit />} />
          <Route path="/warehouse" element={<Warehouse />} />
          <Route path="/warehouse/create" element={<PageWarehouseCreate />} />
          <Route path="/warehouse/edit/:id" element={<PageWarehouseEdit />} />
          <Route path="/order" element={<OrderMain />} />
          <Route path="/order/neworder" element={<NewOrderMain />} />
          <Route path="/product" element={<Product/>}/>
          <Route path="/transaction" element={<Transaction/>}/>
        </Route>
      </Routes>
    </Router>
  );
};

export default App;