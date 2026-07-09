import { useEffect, useState } from "react";
import api from "../services/api";
import "../App.css";

function Employees() {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        api.get("/employees/all")
            .then((response) => {
                setEmployees(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    const deleteEmployee = (id) => {

        if (!window.confirm("Are you sure you want to delete this employee?")) {
            return;
        }

        api.delete(`/employees/${id}`)
            .then(() => {

                setEmployees(
                    employees.filter(employee => employee.id !== id)
                );

                alert("Employee deleted successfully!");

            })
            .catch((error) => {

                console.log(error);
                alert("Unable to delete employee.");

            });

    };

    const filteredEmployees = employees.filter((employee) =>
        employee.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        employee.department.toLowerCase().includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container">

            <h1>Employees</h1>

            <input
                type="text"
                placeholder="🔍 Search by Name, Department or Email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredEmployees.map((employee) => (

                        <tr key={employee.id}>

                            <td>{employee.id}</td>
                            <td>{employee.employeeName}</td>
                            <td>{employee.department}</td>
                            <td>{employee.email}</td>

                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => deleteEmployee(employee.id)}
                                >
                                    🗑 Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Employees;