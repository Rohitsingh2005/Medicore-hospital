import { BarChart, XAxis, Bar, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import patientAnalytics from "../../data/patientAnalytics.json";
import "./PatientRegistrationChart.css";

const PatienRegistrationChart = () => {
    return (
        <div className="patient-chart">
            <div className="patient-chart__header">
                <div className="patient-chart__header__content">
                    <h2>Patient Registration</h2>
                    <p>Monthly Patient Registration overview</p>
                </div>
            </div>
            <div className="patient-chart__content">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={patientAnalytics.patientRegistrations}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                        <XAxis dataKey="month"/>
                        <YAxis />
                        <Tooltip contentStyle={
                            {
                                backgroundColor: "#ffffff",
                                border: "1px solid #e2e8f0",
                                borderRadius: "10px",
                                padding: "10px"
                            }}/>
                        <Bar dataKey="patient" too fill="#087f8c" radius={[6, 6, 0, 0]}/>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default PatienRegistrationChart;