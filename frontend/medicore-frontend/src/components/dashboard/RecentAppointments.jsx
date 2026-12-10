import recentAppointmentsData from "../../data/recentAppointments.json";
import "./RecentAppointments.css";

const RecentAppointments = () => {

    const appointments = recentAppointmentsData.recentAppointments;
    const getStatus = (status) => {
        switch(status) {
            case "Completed":
                return "completed";
            
            case "Upcoming":
                return "upcoming";

            case "Cancelled":
                return "cancelled";
            
            default:
                return "";
        }
    }

    return (
        <div className="recent-appointments">
            <div className="recent-appointments__header">
                <div>
                    <h2>Recent Appointments</h2>
                    <p>Latest hospital appointment records</p>
                </div>
            </div>
            <div className="recent-appointments__table-wrapper">
                <table className="recent-appointments__table">
                    <thead>
                        <tr>
                            <th>Patient</th>
                            <th>Doctor</th>
                            <th>Department</th>
                            <th>Date & Time</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <div className="patient-info">
                                        <strong>{item.patientName}</strong>
                                        <span>{item.patientID}</span>
                                    </div>
                                </td>
                                <td>{item.doctorName}</td>
                                <td>{item.department}</td>
                                <td>
                                    <div className="appointment-deatetime">
                                        <span>{item.date}</span>
                                         <span>{item.time}</span>
                                    </div>
                                </td>
                                <td>
                                    <span className={`appointment-status appointment-status--${getStatus(item.status)}`}>   
                                         {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default RecentAppointments;