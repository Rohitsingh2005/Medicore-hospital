import {BrowserRouter, Routes, Route} from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <AdminLayout>
            <Dashboard />
          </AdminLayout>
        }/>
      </Routes>
    </BrowserRouter>
  )
};

export default App;