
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
        <Route path="/noemployee" element={<PrivateRoute><NoEmploye /></PrivateRoute>} />
        <Route path="/" element={<Layout />}>
          <Route path="home" element={<PrivateRoute><ManagerPage /></PrivateRoute>} />
          <Route path="manager" element={<PrivateRoute><ManagerPage /></PrivateRoute>} />
          <Route path="employee" element={<PrivateRoute><EmployeePage /></PrivateRoute>} />
          <Route path="customer" element={<PrivateRoute><CustomerPage /></PrivateRoute>} />
          <Route path="resetpassword" element={<PrivateRoute><Password /></PrivateRoute>} />
          <Route path="count" element={<PrivateRoute><PageCount /></PrivateRoute>} />
          <Route path="count/create" element={<PrivateRoute><InventoryCountCreate /></PrivateRoute>} />
          <Route path="count/edit/:id" element={<PrivateRoute><InventoryCountEdit /></PrivateRoute>} />
          <Route path="DashboardLocation" element={<PrivateRoute><DashboardLocation /></PrivateRoute>} />
          <Route path="TableLocation/:warehouseID" element={<PrivateRoute><TableLocation /></PrivateRoute>} />
          <Route path="Supplier" element={<PrivateRoute><Supplier /></PrivateRoute>} />
          <Route path="SupplierCreate" element={<PrivateRoute><SupplierCreate /></PrivateRoute>} />
          <Route path="SupplierEdit/:id" element={<PrivateRoute><SupplierEdit /></PrivateRoute>} />
          <Route path="warehouse" element={<PrivateRoute><Warehouse /></PrivateRoute>} />
          <Route path="warehouse/create" element={<PrivateRoute><PageWarehouseCreate /></PrivateRoute>} />
          <Route path="warehouse/edit/:id" element={<PrivateRoute><PageWarehouseEdit /></PrivateRoute>} />
          <Route path="order" element={<PrivateRoute><OrderMain /></PrivateRoute>} />
          <Route path="shipment" element={<PrivateRoute><ShipmentMain /></PrivateRoute>} />
          <Route path="shipment/newshipment" element={<PrivateRoute><NewShipment /></PrivateRoute>} />
          <Route path="order/neworder" element={<PrivateRoute><NewOrderMain /></PrivateRoute>} />
          <Route path="order/edit/:id" element={<PrivateRoute><EditOrder /></PrivateRoute>} />
          <Route path="product" element={<PrivateRoute><Product /></PrivateRoute>} />
          <Route path="productEdit/:id" element={<PrivateRoute><ProductEdit /></PrivateRoute>} />
          <Route path="transaction" element={<PrivateRoute><Transaction /></PrivateRoute>} />
          <Route path="transactionEdit/:id" element={<PrivateRoute><TransactionEdit /></PrivateRoute>} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
