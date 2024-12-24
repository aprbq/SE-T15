import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../src/page/login/Login";
import PageCount from "./page/count/count";
import DashboardLocation from "./page/location/dashboardlocation";
import TableLocation from "./page/location/tablelocation";
import Warehouse from "./page/warehouse/warehouse"
import PageWarehouseCreate from "./page/warehouse/createWarehouse";
import PageWarehouseEdit from "./page/warehouse/editWarehouse";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/count" element={<PageCount />} />
        <Route path="DashboardLocation" element={<DashboardLocation />} />
        <Route path="/TableLocation/:warehouseID" element={<TableLocation />} />
        <Route path="/warehouse" element={<Warehouse />} />
        <Route path="/warehouse/create" element={<PageWarehouseCreate />} />
        <Route path="/warehouse/edit/:id" element={<PageWarehouseEdit />} />
      </Routes>
    </Router>
  );
};

export default App;