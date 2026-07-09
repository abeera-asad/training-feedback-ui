import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function AssignTraining() {

    const [assignment, setAssignment] = useState({
        employeeId: "",
        trainingId: "",
        completionDate: ""
    });

    const [employees, setEmployees] = useState([]);
    const [trainings, setTrainings] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:8080/employees/all")
            .then(response => {
                setEmployees(response.data);
            })
            .catch(error => {
                console.log(error);
            });

        axios.get("http://localhost:8080/training/all")
            .then(response => {
                setTrainings(response.data);
            })
            .catch(error => {
                console.log(error);
            });

    }, []);

    const handleChange = (e) => {

        setAssignment({
            ...assignment,
            [e.target.name]: e.target.value
        });

    };

    const assignTraining = () => {

        axios.post("http://localhost:8080/employee-training", assignment)
            .then(() => {

                alert("Training Assigned Successfully!");

                setAssignment({
                    employeeId: "",
                    trainingId: "",
                    completionDate: ""
                });

            })
            .catch(error => {
                console.log(error);
                alert("Error assigning training");
            });

    };

    return (

        <div className="container">

            <h1>Assign Training</h1>

            <label>Employee</label>
            <br />

            <select
                name="employeeId"
                value={assignment.employeeId}
                onChange={handleChange}
            >

                <option value="">Select Employee</option>

                {employees.map(employee => (

                    <option
                        key={employee.id}
                        value={employee.id}
                    >
                        {employee.employeeName} ({employee.department})
                    </option>

                ))}

            </select>

            <br /><br />

            <label>Training</label>
            <br />

            <select
                name="trainingId"
                value={assignment.trainingId}
                onChange={handleChange}
            >

                <option value="">Select Training</option>

                {trainings.map(training => (

                    <option
                        key={training.id}
                        value={training.id}
                    >
                        {training.trainingName}
                    </option>

                ))}

            </select>

            <br /><br />

            <label>Completion Date</label>
            <br />

            <input
                type="date"
                name="completionDate"
                value={assignment.completionDate}
                onChange={handleChange}
            />

            <br /><br />

            <button onClick={assignTraining}>
                Assign Training
            </button>

        </div>

    );

}

export default AssignTraining;