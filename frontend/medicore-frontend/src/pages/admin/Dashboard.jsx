import { Users, CalendarDays, Stethoscope, DollarSign } from "lucide-react";

const Dashboard = () => {
    const statistics = [
        {
            title: "Total Patients",
            value: "1,250",
            icon: Users
        },
        {
            title: "Appointments",
            value: "86",
            icon: CalendarDays
        },
        {
            title: "Total Doctors",
            value: "48",
            icon: Stethoscope
        },
        {
            title: "Revenue",
            value: "$2,45,000",
            icon: DollarSign
        },
    ]
    return (
        <div>
            <div className="page-heading">
                <h1>Dashboard</h1>
                <p>Welcome back! Here`s your hospital overview</p>
            </div>
            <div className="stats-grid">
                {statistics.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <div className="stat-card" key={index}>
                            <div>
                                <p>{item.title}</p>
                                <h2>{item.value}</h2>
                            </div>
                            <Icon size={28} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Dashboard;