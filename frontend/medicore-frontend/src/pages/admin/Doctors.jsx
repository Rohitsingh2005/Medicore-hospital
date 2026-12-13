import { useState, useEffect } from "react";
import { Search, Plus, Eye, Pencil, Trash2, Target } from "lucide-react";
import DoctorsData from "../../data/DoctorsData.json";
import "./Doctors.css";
import AddDoctorForm from "../../components/doctors/AddDoctorForm";
import UpdateDoctorInfo from "../../components/doctors/UpdateDoctorInfo";

const Doctors = () => {
    const [doctors, setDoctors] = useState(() => {
        const savedDoctors = localStorage.getItem("medicore-doctors");
        return savedDoctors ? JSON.parse(savedDoctors) : DoctorsData.doctors;
    });

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const departments = ["All", ...new Set(doctors.map((doctor) => doctor.department))];
    const filteredDoctors = doctors.filter((doctor) => {
    const searchValue = `${doctor.name || ""} ${doctor.email || ""}`.toLowerCase();
    const matchesSearch = searchValue.includes(searchTerm.trim().toLowerCase());
    const matchesDepartment = departmentFilter === "All" || doctor.department === departmentFilter;
    const matchesStatus = statusFilter === "All" || doctor.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
    });

    const handleAddDoctor = (newDoctor) => {
        const doctorWithId = {
            ...newDoctor,
            id: Date.now(),
        };

        setDoctors((previousDoctors) => [
            ...previousDoctors,
            doctorWithId,
        ]);

        setIsFormOpen(false);
    }

    const updateDoctor = (doctor) => {

        updateDoctorInfo = {
            [name]: value
        }
        setDoctors((previousDoctors) => [
            ...previousDoctors,

        ])
    }

    return (
        <div className="doctors-page">
            <div className="doctors-page__header">
                <div>
                    <h1>Doctor Management</h1>
                    <p>Manage hospital doctors and their information</p>
                </div>
                <button className="doctors-page__add-button" onClick={() => setIsFormOpen(true)}>
                    <Plus size={20}/>
                    Add Doctor
                </button>
            </div>
            <div className="doctors-page__summary">
                <h3>Total Doctors</h3>
                <strong>{doctors.length}</strong>
            </div>
            {isFormOpen && (
                <div className="doctor-form__overlay">
                    <AddDoctorForm onclose={() => setIsFormOpen(false)} onAddDoctor={handleAddDoctor} />
                </div>
            )}
            <div className="doctors-page__content">
                <div className="doctors-page__toolbar">
                    <div className="doctors-page__search">
                        <Search size={18}/>
                        <input type="text" placeholder="Search by doctor name or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
                    </div>
                    <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
                        {departments.map((department) => (
                            <option value={department} key={department}>
                                {department === "All" ? "All departments" : department}
                            </option>
                        ))}
                    </select>
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="All">All Statuses</option>
                        <option value="Available">Available</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Unavailable">Unavailable</option>
                    </select>
                </div>
                <div className="doctors-page__table-wrapper">
                    <table className="doctors-page__table">
                        <thead>
                            <tr>
                                <th>Doctor</th>
                                <th>Department</th>
                                <th>Qualification</th>
                                <th>Experience</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDoctors.length > 0 ? (filteredDoctors.map((doctor) => (
                                <tr key={doctor.id}>
                                    <td>
                                        <div className="doctor-info">
                                            <strong>{doctor.name}</strong>
                                            <span>{doctor.email}</span>
                                        </div>
                                    </td>
                                    <td>{doctor.department}</td>
                                    <td>{doctor.qualification}</td>
                                    <td>{doctor.experience} years</td>
                                    <td>
                                        <span className={`doctor-status doctor-status--${doctor.status.toLowerCase().replace(" ", "-")}`}>
                                            {doctor.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="doctor-actions">
                                            <button title="View Doctor"><Eye size={17} /></button>
                                            <button title="Edit Doctor"><Pencil size={17} /></button>
                                            <button title="Delete Doctor"><Trash2 size={17} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="doctors-page__empty">No Doctos Found</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
                <p className="doctors-page__result-count">
                    Showing {filteredDoctors.length} of {doctors.length} doctors
                </p>
            </div>
        </div>
    )
}

export default Doctors;