import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../src/page/login/Login";
import Layout from "../src/components/Layout";
import PageCount from "./page/Count/Count";
import DashboardLocation from "./page/location/dashboardlocation";
import TableLocation from "./page/location/tablelocation";
import Supplier from "./page/supplier/supplier";
import SupplierCreate from "./page/supplier/supplierCreate";
import SupplierEdit from "./page/supplier/supplierEdit";
import Warehouse from "./page/warehouse/warehouse"
import PageWarehouseCreate from "./page/warehouse/createWarehouse";
import PageWarehouseEdit from "./page/warehouse/editWarehouse";
import OrderList from "./components/order/create/OrderList"
import Shipment from "./page/shipment/shipment"
import EditOrder from "./components/order/edit/EditOrder"
import NewOrderMain  from './page/order/NewOrderMain';
import Product from './page/Product/ProductUI'
import Transaction from './page/Transaction/transaction'
import ManagerPage from "../src/page/dash/Dash";
import Dashboard from "../src/page/dash/Dash";
import EmployeePage from "../src/page/employee/Employee";
import CustomerPage from "../src/page/customer/Customer";



const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="home" element={<ManagerPage />} />
          <Route path="manager" element={<ManagerPage />} />
          <Route path="employee" element={<EmployeePage />} />
          <Route path="customer" element={<CustomerPage />} />
          <Route path="count" element={<PageCount />} />
          <Route path="DashboardLocation" element={<DashboardLocation />} />
          <Route path="TableLocation/:warehouseID" element={<TableLocation />} />
          <Route path="Supplier" element={<Supplier />} />
          <Route path="SupplierCreate" element={<SupplierCreate />} />
          <Route path="SupplierEdit/:id" element={<SupplierEdit />} />
          <Route path="warehouse" element={<Warehouse />} />
          <Route path="warehouse/create" element={<PageWarehouseCreate />} />
          <Route path="warehouse/edit/:id" element={<PageWarehouseEdit />} />
          <Route path="order" element={<OrderList />} />
          <Route path="shipment" element={<Shipment />} />
          <Route path="order/neworder" element={<NewOrderMain />} />
          <Route path="order/edit/:id" element={<EditOrder />} />
          <Route path="product" element={<Product/>}/>
          <Route path="transaction" element={<Transaction/>}/>
        </Route>
      </Routes>
    </Router>
  );
};

export default App;