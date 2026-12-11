import {BrowserRouter, Routes, Route} from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Doctors from "./pages/admin/Doctors";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <AdminLayout>
            <Dashboard />
          </AdminLayout>
        }/>
      <Route path="/doctors" element={
          <AdminLayout>
            <Doctors />
          </AdminLayout>
        }/>
      </Routes>
    </BrowserRouter>
  )
};

export default App;