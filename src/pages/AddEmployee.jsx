import { useState } from "react";
import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";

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

        if (

            employee.employeeName.trim() === "" ||

            employee.department.trim() === "" ||

            employee.email.trim() === ""

        ) {

            alert("Please fill all fields.");

            return;

        }

        api.post("/employees", employee)

            .then(() => {

                alert("Employee added successfully!");

                setEmployee({

                    employeeName: "",

                    department: "",

                    email: ""

                });

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to save employee.");

            });

    };

    return (

        <>

            <PageHeader
                title="Add Employee"
            />

            <ContentCard>

                <div className="form-container">

                    <div className="form-group">

                        <label>Employee Name</label>

                        <input

                            type="text"

                            name="employeeName"

                            placeholder="Enter employee name"

                            value={employee.employeeName}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="form-group">

                        <label>Department</label>

                        <input

                            type="text"

                            name="department"

                            placeholder="Enter department"

                            value={employee.department}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="form-group">

                        <label>Email</label>

                        <input

                            type="email"

                            name="email"

                            placeholder="Enter email address"

                            value={employee.email}

                            onChange={handleChange}

                        />

                    </div>

                    <button
                        className="primary-btn"
                        onClick={saveEmployee}
                    >
                        Save Employee
                    </button>

                </div>

            </ContentCard>

        </>

    );

}

export default AddEmployee;