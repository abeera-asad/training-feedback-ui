import { useEffect, useState } from "react";
import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";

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

        loadEmployees();

        loadTrainings();

    }, []);

    const loadEmployees = () => {

        api.get("/employees/all")

                .then((response)=>{

                    setEmployees(response.data);

                })

                .catch(console.log);

    };

    const loadTrainings = () => {

        api.get("/training/all")

                .then((response)=>{

                    setTrainings(response.data);

                })

                .catch(console.log);

    };

    const handleChange = (e) => {

        setAssignment({

            ...assignment,

            [e.target.name]:e.target.value

        });

    };

    const assignTraining = () => {

        if(

            assignment.employeeId==="" ||

            assignment.trainingId==="" ||

            assignment.completionDate===""

        ){

            alert("Please complete all fields.");

            return;

        }

        api.post("/employee-training",assignment)

            .then(()=>{

                alert("Training assigned successfully!");

                setAssignment({

                    employeeId:"",

                    trainingId:"",

                    completionDate:""

                });

            })

            .catch(console.log);

    };

    return(

        <>

            <PageHeader

                title="Assign Training"

            />

            <ContentCard>

                <div className="form-container">

                    <div className="form-group">

                        <label>Employee</label>

                        <select

                            name="employeeId"

                            value={assignment.employeeId}

                            onChange={handleChange}

                        >

                            <option value="">Select Employee</option>

                            {

                                employees.map(employee=>(

                                    <option

                                        key={employee.id}

                                        value={employee.id}

                                    >

                                        {employee.employeeName} ({employee.department})

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Training</label>

                        <select

                            name="trainingId"

                            value={assignment.trainingId}

                            onChange={handleChange}

                        >

                            <option value="">Select Training</option>

                            {

                                trainings.map(training=>(

                                    <option

                                        key={training.id}

                                        value={training.id}

                                    >

                                        {training.trainingName}

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Completion Date</label>

                        <input

                            type="date"

                            name="completionDate"

                            value={assignment.completionDate}

                            onChange={handleChange}

                        />

                    </div>

                    <button

                        className="primary-btn"

                        onClick={assignTraining}

                    >

                        Assign Training

                    </button>

                </div>

            </ContentCard>

        </>

    );

}

export default AssignTraining;