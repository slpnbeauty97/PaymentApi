import { Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Invoice from "../pages/Invoice/Invoice";
import Success from "../pages/Success/Success";
import Dashboard from "../pages/Dashboard/Dashboard";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Landing />} />

      <Route path="/invoice/:id" element={<Invoice />} />

      <Route path="/payment-success" element={<Success />} />

      <Route path="/dashboard" element={<Dashboard />} />

    </Routes>
  );
}

export default App;