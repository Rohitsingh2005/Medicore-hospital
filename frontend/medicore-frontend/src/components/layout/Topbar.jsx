import { Search, Bell, UserCircle } from "lucide-react";

import "./Topbar.css"
const Topbar = () => {
    return (
        <header className="topbar">
            <div className="topbar-search">
                <Search size={18}/>
                <input type="text" placeholder="Search patients, doctors..."/>
            </div>
            <div className="topbar-actions">
                <button className="notification-btn">
                    <Bell size={20} />
                </button>
                <div className="profile">
                    <UserCircle size={35}/>
                    <div>
                        <h4>Admin User</h4>
                        <span>Super Admin</span>
                    </div>
                </div>
            </div>
        </header>
    )
};
export default Topbar;