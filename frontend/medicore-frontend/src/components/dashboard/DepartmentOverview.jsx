import departmentData from "../../data/departmentData.json";
import { Stethoscope, Users, CalendarDays } from "lucide-react";

import "./DepartmentOverview.css";
const DepartmentOverview = () => {
    const departments = departmentData.departments;

    return (
        <div className="department-overview">
            <div className="department-overview__header">
                  <h2>Department Overview</h2>
                  <p>Hospital department statistics</p>
            </div>
            <div className="department-overview__grid">
                {departments.map((department) => (
                    <div className="department-card" key={department.id}>
                        <h3>{department.name}</h3>
                        <div className="department-card__stats">
                            <div className="department-card__stat">
                                <Stethoscope size={18}/>
                                <div>
                                    <strong>{department.doctors}</strong>
                                    <span>Doctors</span>
                                </div>
                            </div>
                            <div className="department-card__stat">
                                <Users size={18}/>
                                <div>
                                    <strong>{department.patients}</strong>
                                    <span>Patients</span>
                                </div>
                            </div>
                            <div className="department-card__stat">
                                <CalendarDays size={18}/>
                                <div>
                                    <strong>{department.appointments}</strong>
                                    <span>Appointments</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DepartmentOverview;