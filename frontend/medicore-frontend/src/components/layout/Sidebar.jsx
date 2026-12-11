import {LayoutDashboard, Users, Stethoscope, CalendarDays, Building2, FileText, Pill,
    FlaskConical, CreditCard, Settings, LogOut
} from "lucide-react"

import "./Sidebar.css";
import { NavLink } from "react-router-dom";
const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <img src="/src/assets/medicore-logo.png" alt="medicore-logo" className="sidebar-logo"/>
            </div>
            <nav className="sidebar-menu">
                <p className="menu-heading">MAIN MENU</p>
                <NavLink to="/" end className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}>
                    <LayoutDashboard size={20}/>
                    <span>Dashboard</span>
                </NavLink>
                <a href="#" className="menu-item">
                    <Users size={20}/>
                    <span>Patients</span>
                </a>
                <NavLink to="/doctors"className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}>
                    <Stethoscope size={20}/>
                    <span>Doctors</span>
                </NavLink>
                <a href="#" className="menu-item">
                    <CalendarDays size={20}/>
                    <span>Appointments</span>
                </a>
                <a href="#" className="menu-item">
                    <Building2 size={20}/>
                    <span>Departments</span>
                </a>
                <p className="menu-heading">HOSPITAL SERVICES</p>
                <a href="#" className="menu-item">
                    <FileText size={20}/>
                    <span>Medical Records</span>
                </a>
                <a href="#" className="menu-item">
                    <FlaskConical size={20}/>
                    <span>Laboratory</span>
                </a>
                <a href="#" className="menu-item">
                    <Pill size={20}/>
                    <span>Pharmacy</span>
                </a>
                <a href="#" className="menu-item">
                    <CreditCard size={20}/>
                    <span>Billing</span>
                </a>
            </nav>
            <div className="sidebar-bottom">
                <a href="#" className="menu-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </a>
                <a href="#" className="menu-item">
                    <LogOut size={20} />
                    <span>Logout</span>
                </a>
            </div>
        </aside>
    )
};
export default Sidebar;