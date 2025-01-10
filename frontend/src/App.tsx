// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import LoginPage from "../src/page/login/Login";
// import Layout from "../src/components/Layout";
// import PageCount from "./page/Count/Count";
// import DashboardLocation from "./page/location/dashboardlocation";
// import TableLocation from "./page/location/tablelocation";
// import Supplier from "./page/supplier/supplier";
// import SupplierCreate from "./page/supplier/supplierCreate";
// import SupplierEdit from "./page/supplier/supplierEdit";
// import Warehouse from "./page/warehouse/warehouse"
// import PageWarehouseCreate from "./page/warehouse/createWarehouse";
// import PageWarehouseEdit from "./page/warehouse/editWarehouse";
// import OrderList from "./components/order/create/OrderList"
// import Shipment from "./page/shipment/shipment"
// import EditOrder from "./components/order/edit/EditOrder"
// import NewOrderMain  from './page/order/NewOrderMain';
// import Product from './page/Product/ProductUI'
// import Transaction from './page/Transaction/transaction'
// import ManagerPage from "../src/page/dash/Dash";
// import Dashboard from "../src/page/dash/Dash";
// import EmployeePage from "../src/page/employee/Employee";
// import CustomerPage from "../src/page/customer/Customer";



// const App: React.FC = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginPage />} />
//         <Route path="/" element={<Layout />}>
//           <Route path="dashboard" element={<Dashboard />} />
//           <Route path="home" element={<ManagerPage />} />
//           <Route path="manager" element={<ManagerPage />} />
//           <Route path="employee" element={<EmployeePage />} />
//           <Route path="customer" element={<CustomerPage />} />
//           <Route path="count" element={<PageCount />} />
//           <Route path="DashboardLocation" element={<DashboardLocation />} />
//           <Route path="TableLocation/:warehouseID" element={<TableLocation />} />
//           <Route path="Supplier" element={<Supplier />} />
//           <Route path="SupplierCreate" element={<SupplierCreate />} />
//           <Route path="SupplierEdit/:id" element={<SupplierEdit />} />
//           <Route path="warehouse" element={<Warehouse />} />
//           <Route path="warehouse/create" element={<PageWarehouseCreate />} />
//           <Route path="warehouse/edit/:id" element={<PageWarehouseEdit />} />
//           <Route path="order" element={<OrderList />} />
//           <Route path="shipment" element={<Shipment />} />
//           <Route path="order/neworder" element={<NewOrderMain />} />
//           <Route path="order/edit/:id" element={<EditOrder />} />
//           <Route path="product" element={<Product/>}/>
//           <Route path="transaction" element={<Transaction/>}/>
//         </Route>
//       </Routes>
//     </Router>
//   );
// };   /////

// export default App;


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
import OrderList from "./components/order/create/OrderList";
import Shipment from "./page/shipment/shipment";
import EditOrder from "./components/order/edit/EditOrder";
import NewOrderMain from './page/order/NewOrderMain';
import Product from './page/Product/ProductUI';
import Transaction from './page/Transaction/transaction';
import TransactionEdit from './page/Transaction/transactionEdit';
import ManagerPage from "../src/page/dash/Dash";
import Dashboard from "../src/page/dash/Dash";
import EmployeePage from "../src/page/employee/Employee";
import CustomerPage from "../src/page/customer/Customer";
import PrivateRoute from "./PrivateRoute"; 

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="home" element={<PrivateRoute><ManagerPage /></PrivateRoute>} />
          <Route path="manager" element={<PrivateRoute><ManagerPage /></PrivateRoute>} />
          <Route path="employee" element={<PrivateRoute><EmployeePage /></PrivateRoute>} />
          <Route path="customer" element={<PrivateRoute><CustomerPage /></PrivateRoute>} />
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
          <Route path="order" element={<PrivateRoute><OrderList /></PrivateRoute>} />
          <Route path="shipment" element={<PrivateRoute><Shipment /></PrivateRoute>} />
          <Route path="order/neworder" element={<PrivateRoute><NewOrderMain /></PrivateRoute>} />
          <Route path="order/edit/:id" element={<PrivateRoute><EditOrder /></PrivateRoute>} />
          <Route path="product" element={<PrivateRoute><Product /></PrivateRoute>} />
          <Route path="transaction" element={<PrivateRoute><Transaction /></PrivateRoute>} />
          <Route path="transactionEdit/:id" element={<PrivateRoute><TransactionEdit /></PrivateRoute>} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
