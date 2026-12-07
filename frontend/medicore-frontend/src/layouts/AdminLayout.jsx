import { children } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import "./AdminLayout.css";

const AdminLayout = ({children}) => {
    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="main-section">
                <Topbar />
                <main className="page-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;