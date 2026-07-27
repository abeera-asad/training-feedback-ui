import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";
import StatusBadge from "../components/StatusBadge";

import "../App.css";

function EmployeeTraining() {

    const [records, setRecords] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadAssignments();

    }, []);

    const loadAssignments = () => {

        api.get("/employee-training/all")

            .then((response) => {

                setRecords(response.data);

            })

            .catch(console.log);

    };

    const filteredRecords = records.filter(record =>

        record.employee.employeeName
            .toLowerCase()
            .includes(search.toLowerCase())

        ||

        record.training.trainingName
            .toLowerCase()
            .includes(search.toLowerCase())

        ||

        record.feedbackStatus
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <>

            <PageHeader

                title="Assignment List"

            />

            <ContentCard>

                <div
                    style={{
                        display:"flex",
                        justifyContent:"space-between",
                        alignItems:"center",
                        marginBottom:"25px"
                    }}
                >

                    <div>

                        <h3>Total Assignments</h3>

                        <p
                            style={{
                                color:"#64748B"
                            }}
                        >
                            {records.length} Assigned Trainings
                        </p>

                    </div>

                    <div
                        style={{
                            position:"relative"
                        }}
                    >

                        <FaSearch

                            style={{
                                position:"absolute",
                                left:"15px",
                                top:"15px",
                                color:"#94A3B8"
                            }}

                        />

                        <input

                            className="search-box"

                            placeholder="Search Assignment..."

                            value={search}

                            onChange={(e)=>
                                setSearch(e.target.value)
                            }

                            style={{
                                paddingLeft:"42px"
                            }}

                        />

                    </div>

                </div>

                <table className="data-table">

                    <thead>

                    <tr>

                        <th>Employee</th>

                        <th>Training</th>

                        <th>Completion Date</th>

                        <th>Due Date</th>

                        <th>Status</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        filteredRecords.map(record=>(

                            <tr key={record.id}>

                                <td>

                                    {record.employee.employeeName}

                                </td>

                                <td>

                                    {record.training.trainingName}

                                </td>

                                <td>

                                    {record.completionDate}

                                </td>

                                <td>

                                    {record.feedbackDueDate}

                                </td>

                                <td>

                                    <StatusBadge

                                        status={record.feedbackStatus}

                                    />

                                </td>

                            </tr>

                        ))

                    }

                    </tbody>

                </table>

            </ContentCard>

        </>

    );

}

export default EmployeeTraining;