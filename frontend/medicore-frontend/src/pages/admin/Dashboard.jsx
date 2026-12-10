import {
  Users,
  CalendarDays,
  Stethoscope,
  IndianRupee
} from "lucide-react";

import dashboardData from "../../data/dashboardData.json";
import "./Dashboard.css";
import PatienRegistrationChart from "../../components/dashboard/PatientRegistrationChart";
import AppointmentOverview from "../../components/dashboard/AppointmentOverview";
import RecentAppointments from "../../components/dashboard/RecentAppointments";
import DepartmentOverview from "../../components/dashboard/DepartmentOverview";

const iconMap = {
  users: Users,
  calendar: CalendarDays,
  stethoscope: Stethoscope,
  revenue: IndianRupee
};

function Dashboard() {
  const statistics = dashboardData.statistics;

  return (
    <div className="dashboard">
      <div className="page-heading">
        <h1>Admin Dashboard</h1>
        <p>Welcome to MediCore Hospital Management System</p>
      </div>

      <div className="stats-grid">
        {statistics.map((item) => {
          const Icon = iconMap[item.icon];

          return (
            <div className="stat-card" key={item.id}>
              <div className="stat-card__icon">
                {Icon && <Icon size={24} />}
              </div>

              <h3>{item.title}</h3>
              <h2>
                {item.icon === "revenue"
                  ? `₹${item.value.toLocaleString("en-IN")}`
                  : item.value.toLocaleString("en-IN")}
              </h2>

              <p>{item.change} from last month</p>
            </div>
          );
        })}
      </div>
      <div className="dashboard__charts">
        <AppointmentOverview />
        <PatienRegistrationChart />
      </div>
      <RecentAppointments />
      <DepartmentOverview />
    </div>
  );
}

export default Dashboard;