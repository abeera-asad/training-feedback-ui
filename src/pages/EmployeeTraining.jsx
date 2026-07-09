import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function EmployeeTraining() {

    const [records, setRecords] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios.get("http://localhost:8080/employee-training/all")
            .then((response) => {
                setRecords(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    const filteredRecords = records.filter((record) =>
        record.employee.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        record.training.trainingName.toLowerCase().includes(search.toLowerCase()) ||
        record.feedbackStatus.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container">

            <h1>Employee Training</h1>

            <p>Total Records: {filteredRecords.length}</p>

            <input
                type="text"
                placeholder="🔍 Search Employee, Training or Status..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <table>

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Employee</th>
                    <th>Training</th>
                    <th>Completion Date</th>
                    <th>Due Date</th>
                    <th>Status</th>
                </tr>

                </thead>

                <tbody>

                {filteredRecords.map((record) => (

                    <tr key={record.id}>

                        <td>{record.id}</td>

                        <td>{record.employee.employeeName}</td>

                        <td>{record.training.trainingName}</td>

                        <td>{record.completionDate}</td>

                        <td>{record.feedbackDueDate}</td>

                        <td>
                            <span
                                className={
                                    record.feedbackStatus === "COMPLETED"
                                        ? "status completed"
                                        : record.feedbackStatus === "PENDING"
                                        ? "status pending"
                                        : "status overdue"
                                }
                            >
                                {record.feedbackStatus}
                            </span>
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    );

}

export default EmployeeTraining;