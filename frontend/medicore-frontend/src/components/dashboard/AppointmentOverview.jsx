import AppointmentOverviewData from "../../data/appointmentData.json";
import "./AppointmentOverview.css";
import { PieChart, Pie, Cell, Legend, Tooltip,  ResponsiveContainer } from "recharts";

const AppointmentOverview = () => {
    const appointments = AppointmentOverviewData.appointmentOverview;
    return (
        <div className="appointment-overview">
            <div className="appointment-overview__header">
                <div>
                    <h2>Appointment Overview</h2>
                    <p>Appointment status distribution</p>
                </div>
                <div className="appointment-overview__chart">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={appointments} dataKey="value" nameKey="status" cx="50%" cy="50%" innerRadius={65} outerRadius={100} paddingAngle={4}>
                              {appointments.map((item) => (
                                <Cell key={item.id} fill={item.color} />
                              ))}
                            </Pie> 
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
export default AppointmentOverview;