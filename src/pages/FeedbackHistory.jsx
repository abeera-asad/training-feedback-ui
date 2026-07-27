import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";
import StatusBadge from "../components/StatusBadge";

import "../App.css";

function FeedbackHistory() {

    const [feedbacks, setFeedbacks] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadFeedback();

    }, []);

    const loadFeedback = () => {

        api.get("/feedback/all")

                .then((response) => {

                    setFeedbacks(response.data);

                })

                .catch(console.log);

    };

    const filteredFeedbacks = feedbacks.filter(feedback =>

        feedback.employeeTraining.employee.employeeName
            .toLowerCase()
            .includes(search.toLowerCase())

        ||

        feedback.employeeTraining.training.trainingName
            .toLowerCase()
            .includes(search.toLowerCase())

        ||

        feedback.comments
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <>

            <PageHeader

                title="Feedback History"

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

                        <h3>Total Feedback</h3>

                        <p
                            style={{
                                color:"#64748B"
                            }}
                        >
                            {feedbacks.length} Feedback Submitted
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
                                left:"16px",
                                top:"15px",
                                color:"#94A3B8"
                            }}

                        />

                        <input

                            className="search-box"

                            placeholder="Search Feedback..."

                            value={search}

                            onChange={(e)=>
                                setSearch(e.target.value)
                            }

                            style={{
                                paddingLeft:"45px"
                            }}

                        />

                    </div>

                </div>

                <table className="data-table">

                    <thead>

                    <tr>

                        <th>Employee</th>

                        <th>Training</th>

                        <th>Rating</th>

                        <th>Status</th>

                        <th>Comments</th>

                    </tr>

                    </thead>

                    <tbody>

                    {filteredFeedbacks.map(feedback=>(

                        <tr key={feedback.id}>

                            <td>

                                {feedback.employeeTraining.employee.employeeName}

                            </td>

                            <td>

                                {feedback.employeeTraining.training.trainingName}

                            </td>

                            <td>

                                ⭐ {feedback.overallEffectiveness}/5

                            </td>

                            <td>

                                <StatusBadge

                                    status={feedback.employeeTraining.feedbackStatus}

                                />

                            </td>

                            <td>

                                {feedback.comments}

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </ContentCard>

        </>

    );

}

export default FeedbackHistory;