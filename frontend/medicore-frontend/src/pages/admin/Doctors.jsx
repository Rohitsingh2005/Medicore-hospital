import { useState, useEffect } from "react";
import { Search, Plus, Eye, Pencil, Trash2 } from "lucide-react";
import DoctorsData from "../../data/DoctorsData.json";
import "./Doctors.css";
import AddDoctorForm from "../../components/doctors/AddDoctorForm";

const Doctors = () => {
    const [doctors, setDoctors] = useState(() => {
        try {
            const savedDoctors = localStorage.getItem("medicore-doctors");

            if (savedDoctors) {
                const parsedDoctors = JSON.parse(savedDoctors);

                if (Array.isArray(parsedDoctors)) {
                    return parsedDoctors;
                }
            }
        } catch (error) {
            console.error("Error loading doctors:", error);
        }

        if (Array.isArray(DoctorsData)) {
            return DoctorsData;
        }

        if (Array.isArray(DoctorsData?.doctors)) {
            return DoctorsData.doctors;
        }

        return [];
    });

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    useEffect(() => {
        localStorage.setItem("medicore-doctors", JSON.stringify(doctors));
    }, [doctors]);
    const safeDoctors = Array.isArray(doctors) ? doctors : [];
    const departments = [
        "All",
        ...new Set(
            safeDoctors
                .map((doctor) => doctor.department)
                .filter(Boolean)
        )
    ];

    const filteredDoctors = safeDoctors.filter((doctor) => {

        const searchValue = `${doctor.name || ""} ${doctor.email || ""}`
            .toLowerCase();

        const matchesSearch = searchValue.includes(
            searchTerm.trim().toLowerCase()
        );

        const matchesDepartment =
            departmentFilter === "All" ||
            doctor.department === departmentFilter;

        const matchesStatus =
            statusFilter === "All" ||
            doctor.status === statusFilter;

        return (
            matchesSearch &&
            matchesDepartment &&
            matchesStatus
        );
    });

    const handleAddDoctor = (newDoctor) => {
        const doctorWithId = {
            ...newDoctor,
            id: Date.now()
        };

        setDoctors((previousDoctors) => [
            ...previousDoctors,
            doctorWithId
        ]);

        setIsFormOpen(false);
    };

    const handleSaveDoctor = (doctorData) => {
        if (selectedDoctor) {
            setDoctors((previousDoctors) =>
                previousDoctors.map((doctor) =>
                    doctor.id === selectedDoctor.id
                        ? {
                            ...doctorData,
                            id: selectedDoctor.id
                        }
                        : doctor
                )
            );
        } else {
            setDoctors((previousDoctors) => [
                ...previousDoctors,
                {
                    ...doctorData,
                    id: Date.now()
                }
            ]);
        }

        setSelectedDoctor(null);
        setIsFormOpen(false);
    };

    const handleDeleteDoctor = (doctorID) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this doctor?"
        );

        if (!confirmDelete) return;

        setDoctors((previousDoctors) =>
            previousDoctors.filter(
                (doctor) => doctor.id !== doctorID
            )
        );
    };

    const handleOpenAddForm = () => {
        setSelectedDoctor(null);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setSelectedDoctor(null);
    };

    return (
        <div className="doctors-page">
            <div className="doctors-page__header">
                <div>
                    <h1>Doctor Management</h1>
                    <p> Manage hospital doctors and their information </p>
                </div>
                <button className="doctors-page__add-button" onClick={handleOpenAddForm}>
                    <Plus size={20} /> Add Doctor
                </button>
            </div>
            <div className="doctors-page__summary">
                <h3>Total Doctors</h3>
                <strong>{safeDoctors.length}</strong>
            </div>
            {isFormOpen && (
                <div className="doctor-form__overlay">
                    <AddDoctorForm onClose={handleCloseForm} onSaveDoctor={handleSaveDoctor} initialDoctor={selectedDoctor}/>
                </div>
            )}
            <div className="doctors-page__content">
                <div className="doctors-page__toolbar">
                    <div className="doctors-page__search">
                        <Search size={18} />
                        <input type="text" placeholder="Search by doctor name or email..." value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}/>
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
                            {filteredDoctors.length > 0 ? (
                                filteredDoctors.map((doctor) => (
                                    <tr key={doctor.id}>
                                        <td>
                                            <div className="doctor-info">
                                                <strong> {doctor.name || "N/A"} </strong>
                                                <span> {doctor.email || "N/A"} </span>
                                            </div>
                                        </td>
                                        <td> {doctor.department || "N/A"} </td>
                                        <td> {doctor.qualification || "N/A"} </td>
                                        <td> {doctor.experience ?? 0} years </td>
                                        <td>
                                            <span className={`doctor-status doctor-status--${String((doctor.status || "unknown")
                                                        .toLowerCase().replace(/\s+/g, "-"))}`}>
                                                {doctor.status || "Unknown"}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="doctor-actions">
                                                <button title="View Doctor" onClick={() => alert(`Doctor: ${doctor.name}`)}>
                                                    <Eye size={17} />
                                                </button>
                                                <button title="Edit Doctor" onClick={() => { setSelectedDoctor(doctor); setIsFormOpen(true);}}>
                                                    <Pencil size={17} />
                                                </button>
                                                <button title="Delete Doctor" onClick={() => handleDeleteDoctor(doctor.id)}>
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="doctors-page__empty">
                                        No Doctors Found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <p className="doctors-page__result-count">
                    Showing {filteredDoctors.length} of{" "} {safeDoctors.length} doctors
                </p>
            </div>
        </div>
    );
};

export default Doctors;