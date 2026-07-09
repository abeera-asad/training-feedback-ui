import { useState } from "react";
import axios from "axios";
import "../App.css";

function AddEmployee() {

    const [employee, setEmployee] = useState({
        employeeName: "",
        department: "",
        email: ""
    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const saveEmployee = () => {

        axios.post("http://localhost:8080/employees", employee)
            .then(() => {

                alert("Employee Added Successfully!");

                setEmployee({
                    employeeName: "",
                    department: "",
                    email: ""
                });

            })
            .catch(error => {
                console.log(error);
                alert("Error Saving Employee");
            });

    };

    return (

        <div className="container">

            <h1>Add Employee</h1>

            <input
                type="text"
                name="employeeName"
                placeholder="Employee Name"
                value={employee.employeeName}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="text"
                name="department"
                placeholder="Department"
                value={employee.department}
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={employee.email}
                onChange={handleChange}
            />

            <br /><br />

            <button onClick={saveEmployee}>
                Save Employee
            </button>

        </div>

    );

}

export default AddEmployee;