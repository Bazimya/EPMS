import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Employee from "./components/Employee";
import Department from "./components/Department";
import Salary from "./components/Salary";
import Reports from "./components/Reports";

function App() {
  return (
    <BrowserRouter>
    
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/department" element={<Department />} />
        <Route path="/salary" element={<Salary />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;