import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../src/page/login/Login";
import PageCount from "./page/Count/Count";
import DashboardLocation from "./page/location/Dashboardlocation";
import TableLocation from "./page/location/tablelocation";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/count" element={<PageCount />} />
        <Route path="DashboardLocation" element={<DashboardLocation />} />
        <Route path="/TableLocation/:warehouseID" element={<TableLocation />} />
      </Routes>
    </Router>
  );
};

export default App;