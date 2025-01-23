
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../src/page/login/Login";
import Layout from "../src/components/Layout";
import PageCount from "./page/Count/Count";
import InventoryCountCreate from "./page/Count/CountCreate";
import InventoryCountEdit from "./page/Count/CountEdit";
import DashboardLocation from "./page/location/dashboardlocation";
import TableLocation from "./page/location/tablelocation";
import Supplier from "./page/supplier/supplier";
import SupplierCreate from "./page/supplier/supplierCreate";
import SupplierEdit from "./page/supplier/supplierEdit";
import Warehouse from "./page/warehouse/warehouse";
import PageWarehouseCreate from "./page/warehouse/createWarehouse";
import PageWarehouseEdit from "./page/warehouse/editWarehouse";
import OrderMain from "./page/order/OrderMain";
import ShipmentMain from "./page/shipment/shipment";
import NewShipment from "./components/shipment/create/NewShipment";
import EditOrder from "./components/order/edit/EditOrder";
import NewOrderMain from './page/order/NewOrderMain';
import Product from './page/Product/ProductUI';
import ProductEdit from './page/Product/ProductEdit';
import Transaction from './page/Transaction/transaction';
import TransactionEdit from './page/Transaction/transactionEdit';
import ManagerPage from "../src/page/dash/Dash";
import EmployeePage from "../src/page/employee/Employee";
import CustomerPage from "../src/page/customer/Customer";
import PrivateRoute from "./PrivateRoute";
import NoEmploye from "./NoEployee";
import Password from "../src/page/reset_password/resetpassword";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/noemployee" element={<NoEmploye />} />
        <Route path="/" element={<Layout />}>
          <Route
            path="home"
            element={
              <PrivateRoute allowedRoles={["Position_A", "Position_B", "Position_C", "Position_D", "Position_E"]}>
                <ManagerPage />
              </PrivateRoute>
            } />
          <Route
            path="employee"
            element={
              <PrivateRoute allowedRoles={["Position_A"]}>
                <EmployeePage />
              </PrivateRoute>
            } />
          <Route
            path="customer"
            element={<PrivateRoute allowedRoles={["Position_A"]}>
              <CustomerPage />
            </PrivateRoute>
            } />
          <Route
            path="resetpassword"
            element={
              <PrivateRoute allowedRoles={["Position_A"]}>
                <Password />
              </PrivateRoute>
            } />
          <Route
            path="count"
            element={
              <PrivateRoute allowedRoles={["Position_B"]}>
                <PageCount />
              </PrivateRoute>
            } />
          <Route
            path="count/create"
            element={
              <PrivateRoute allowedRoles={["Position_B"]}>
                <InventoryCountCreate />
              </PrivateRoute>
            } />
          <Route
            path="count/edit/:id"
            element={
              <PrivateRoute allowedRoles={["Position_B"]}>
                <InventoryCountEdit />
              </PrivateRoute>
            } />
          <Route
            path="DashboardLocation"
            element={
              <PrivateRoute allowedRoles={["Position_D"]}>
                <DashboardLocation />
              </PrivateRoute>
            } />
          <Route
            path="TableLocation/:warehouseID"
            element={
              <PrivateRoute allowedRoles={["Position_D"]}>
                <TableLocation />
              </PrivateRoute>
            } />
          <Route
            path="Supplier"
            element={
              <PrivateRoute allowedRoles={["Position_D"]}>
                <Supplier />
              </PrivateRoute>
            } />
          <Route
            path="SupplierCreate"
            element={
              <PrivateRoute allowedRoles={["Position_D"]}>
                <SupplierCreate />
              </PrivateRoute>
            } />
          <Route
            path="SupplierEdit/:id"
            element={
              <PrivateRoute allowedRoles={["Position_D"]}>
                <SupplierEdit />
              </PrivateRoute>
            } />
          <Route
            path="warehouse"
            element={
              <PrivateRoute allowedRoles={["Position_B"]}>
                <Warehouse />
              </PrivateRoute>
            } />
          <Route
            path="warehouse/create"
            element={
              <PrivateRoute allowedRoles={["Position_B"]}>
                <PageWarehouseCreate />
              </PrivateRoute>
            } />
          <Route
            path="warehouse/edit/:id"
            element={
              <PrivateRoute allowedRoles={["Position_B"]}>
                <PageWarehouseEdit />
              </PrivateRoute>
            } />
          <Route
            path="order"
            element={
              <PrivateRoute allowedRoles={["Position_E"]}>
                <OrderMain />
              </PrivateRoute>
            } />
          <Route
            path="shipment"
            element={
              <PrivateRoute allowedRoles={["Position_E"]}>
                <ShipmentMain />
              </PrivateRoute>
            } />
          <Route
            path="shipment/newshipment"
            element={
              <PrivateRoute allowedRoles={["Position_E"]}>
                <NewShipment />
              </PrivateRoute>
            } />
          <Route
            path="order/neworder"
            element={
              <PrivateRoute allowedRoles={["Position_E"]}>
                <NewOrderMain />
              </PrivateRoute>
            } />
          <Route
            path="order/edit/:id"
            element={
              <PrivateRoute allowedRoles={["Position_E"]}>
                <EditOrder />
              </PrivateRoute>
            } />
          <Route
            path="product"
            element={
              <PrivateRoute allowedRoles={["Position_C"]}>
                <Product />
              </PrivateRoute>
            } />
          <Route
            path="productEdit/:id"
            element={
              <PrivateRoute allowedRoles={["Position_C"]}>
                <ProductEdit />
              </PrivateRoute>
            } />
          <Route
            path="transaction"
            element={
              <PrivateRoute allowedRoles={["Position_C"]}>
                <Transaction />
              </PrivateRoute>
            } />
          <Route
            path="transactionEdit/:id"
            element={
              <PrivateRoute allowedRoles={["Position_C"]}>
                <TransactionEdit />
              </PrivateRoute>
            } />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
