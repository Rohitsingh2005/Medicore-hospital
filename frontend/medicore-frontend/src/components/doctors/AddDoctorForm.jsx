import { useState, useEffect } from "react";
import "./AddDoctorForm.css";

const AddDoctorForm = ({ onClose, onSaveDoctor, initialDoctor = null }) => {
    const [doctor, setDoctor] = useState({
        name: initialDoctor?.name || "",
        email: initialDoctor?.email || "",
        phone: initialDoctor?.phone || "",
        department: initialDoctor?.department ||"",
        qualification: initialDoctor?.qualification || "",
        experience: initialDoctor?.experience || "",
        status: initialDoctor?.status || "Available"
    });

    const handleChange = (event) => {
        const {name, value} = event.target;
        setDoctor((previousDoctor) => ({
            ...previousDoctor,
            [name]: value
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        onSaveDoctor({
            ...doctor,
            experience: Number(doctor.experience)
        });

        setDoctor({
            name: "",
            email: "",
            phone: "",
            department: "",
            qualification: "",
            experience: "",
            status: "Available"
        });
    };

    return (
        <div className="doctor-form">
            <div className="doctor-form__header">
                <h2> {initialDoctor ? "Edit Doctor" : "Add New Doctor" }</h2>
                <button type="button" onClick={onClose}>x</button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="doctor-form__group">
                    <label>Doctor Name</label>
                    <input type="text" name="name" value={doctor.name} onChange={handleChange} placeholder="Enter doctor name" required />
                </div>
                <div className="doctor-form__group">
                    <label>Email</label>
                    <input type="email" name="email" value={doctor.email} onChange={handleChange} placeholder="Enter email" required />
                </div>
                <div className="doctor-form__group">
                    <label>Phone</label>
                    <input type="tel" name="phone" value={doctor.phone} onChange={handleChange} placeholder="Enter phone number" required />
                </div>
                <div className="doctor-form__group">
                    <label>Department</label>
                    <select name="department" value={doctor.department} onChange={handleChange} required>
                        <option value="">Select Department</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="Neurology">Neurology</option>
                        <option value="Orthopedics">Orthopedics</option>
                        <option value="Pediatrics">Pediatrics</option>
                        <option value="Dermatolgy">Dermatolgy</option>
                    </select>
                </div>
                <div className="doctor-form__group">
                    <label>Experience (Years)</label>
                    <input type="number" name="experience" value={doctor.experience} onChange={handleChange} min="0" required />
                </div>
                <div className="doctor-form__group">
                    <label>Status</label>
                    <select name="status" value={doctor.status} onChange={handleChange} required>
                        <option value="Available">Available</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Unavailable">Unavailable</option>
                    </select>
                </div>
                <div className="doctor-form__actions">
                    <button type="button" onClick={onClose}>Cancel</button>
                    <button type="submit" onClick={onClose}>{initialDoctor ? "Update Doctor" : "Add Doctor" }</button>
                </div>
            </form>
        </div>
    );
};

export default AddDoctorForm;