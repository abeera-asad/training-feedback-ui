import { useEffect, useState } from "react";
import {
    FaEdit,
    FaTrash,
    FaSave,
    FaTimes,
    FaSearch
} from "react-icons/fa";

import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";
import StatusBadge from "../components/StatusBadge";

import "../App.css";

function Employees() {

    const [employees, setEmployees] = useState([]);

    const [search, setSearch] = useState("");

    const [editingEmployee, setEditingEmployee] = useState(null);

    const [formData, setFormData] = useState({

        employeeName: "",

        department: "",

        email: ""

    });

    useEffect(() => {

        loadEmployees();

    }, []);

    const loadEmployees = () => {

        api.get("/employees/all")

            .then((response) => {

                setEmployees(response.data);

            })

            .catch(console.log);

    };

    const deleteEmployee = (id) => {

        if (!window.confirm("Delete this employee?"))
            return;

        api.delete(`/employees/${id}`)

            .then(() => {

                setEmployees(

                    employees.filter(emp => emp.id !== id)

                );

            })

            .catch(console.log);

    };

    const editEmployee = (employee) => {

        setEditingEmployee(employee.id);

        setFormData({

            employeeName: employee.employeeName,

            department: employee.department,

            email: employee.email

        });

    };

    const updateEmployee = () => {

        api.put(`/employees/${editingEmployee}`, formData)

            .then(() => {

                setEmployees(

                    employees.map(emp =>

                        emp.id === editingEmployee

                            ? { ...emp, ...formData }

                            : emp

                    )

                );

                setEditingEmployee(null);

            })

            .catch(console.log);

    };

    const filteredEmployees = employees.filter(employee =>

        employee.employeeName.toLowerCase().includes(search.toLowerCase()) ||

        employee.department.toLowerCase().includes(search.toLowerCase()) ||

        employee.email.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <>

            <PageHeader
                title="Employees"
                buttonText="Add Employee"
            />

            <ContentCard>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "25px"
                    }}
                >

                    <div>

                        <h3
                            style={{
                                marginBottom: "5px"
                            }}
                        >
                            Total Employees
                        </h3>

                        <p
                            style={{
                                color: "#64748B"
                            }}
                        >
                            {employees.length} Registered Employees
                        </p>

                    </div>

                    <div
                        style={{
                            position: "relative"
                        }}
                    >

                        <FaSearch
                            style={{
                                position: "absolute",
                                left: "16px",
                                top: "15px",
                                color: "#94A3B8"
                            }}
                        />

                        <input

                            className="search-box"

                            type="text"

                            placeholder="Search employee..."

                            value={search}

                            onChange={(e) =>
                                setSearch(e.target.value)
                            }

                            style={{
                                paddingLeft: "45px"
                            }}

                        />

                    </div>

                </div>

                <table className="data-table">

                    <thead>

                    <tr>

                        <th>Name</th>

                        <th>Department</th>

                        <th>Email</th>

                        <th>Status</th>

                        <th
                            style={{
                                textAlign: "center"
                            }}
                        >
                            Action
                        </th>

                    </tr>

                    </thead>

                    <tbody>

                    {filteredEmployees.map(employee => (

                        <tr key={employee.id}>

                            <td>

                                {editingEmployee === employee.id ?

                                    <input

                                        value={formData.employeeName}

                                        onChange={(e) =>
                                            setFormData({

                                                ...formData,

                                                employeeName: e.target.value

                                            })
                                        }

                                    />

                                    :

                                    employee.employeeName

                                }

                            </td>

                            <td>

                                {editingEmployee === employee.id ?

                                    <input

                                        value={formData.department}

                                        onChange={(e) =>
                                            setFormData({

                                                ...formData,

                                                department: e.target.value

                                            })
                                        }

                                    />

                                    :

                                    employee.department

                                }

                            </td>

                            <td>

                                {editingEmployee === employee.id ?

                                    <input

                                        value={formData.email}

                                        onChange={(e) =>
                                            setFormData({

                                                ...formData,

                                                email: e.target.value

                                            })
                                        }

                                    />

                                    :

                                    employee.email

                                }

                            </td>

                            <td>

                                <StatusBadge
                                    status="Active"
                                />

                            </td>

                            <td>

                                <div className="action-buttons">

                                    {editingEmployee === employee.id ?

                                        <>

                                            <button

                                                className="action-btn save"

                                                onClick={updateEmployee}

                                                title="Save"

                                            >

                                                <FaSave />

                                            </button>

                                            <button

                                                className="action-btn cancel"

                                                onClick={() =>
                                                    setEditingEmployee(null)
                                                }

                                                title="Cancel"

                                            >

                                                <FaTimes />

                                            </button>

                                        </>

                                        :

                                        <>

                                            <button

                                                className="action-btn edit"

                                                onClick={() =>
                                                    editEmployee(employee)
                                                }

                                                title="Edit Employee"

                                            >

                                                <FaEdit />

                                            </button>

                                            <button

                                                className="action-btn delete"

                                                onClick={() =>
                                                    deleteEmployee(employee.id)
                                                }

                                                title="Delete Employee"

                                            >

                                                <FaTrash />

                                            </button>

                                        </>

                                    }

                                </div>

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </ContentCard>

        </>

    );

}

export default Employees;