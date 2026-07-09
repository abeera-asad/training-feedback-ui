import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function FeedbackHistory() {

    const [feedbacks, setFeedbacks] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios.get("http://localhost:8080/feedback/all")
            .then((response) => {
                setFeedbacks(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    const filteredFeedbacks = feedbacks.filter((feedback) =>

        feedback.employeeTraining.employee.employeeName
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        feedback.employeeTraining.training.trainingName
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        feedback.comments
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        feedback.employeeTraining.feedbackStatus
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <div className="container">

            <h1>Feedback History</h1>

            <p>Total Feedback: {filteredFeedbacks.length}</p>

            <input
                type="text"
                placeholder="🔍 Search Employee, Training, Comments..."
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
                    <th>Rating</th>
                    <th>Comments</th>
                    <th>Status</th>
                </tr>

                </thead>

                <tbody>

                {filteredFeedbacks.map((feedback) => (

                    <tr key={feedback.id}>

                        <td>{feedback.id}</td>

                        <td>{feedback.employeeTraining.employee.employeeName}</td>

                        <td>{feedback.employeeTraining.training.trainingName}</td>

                        <td>{feedback.overallEffectiveness}/5</td>

                        <td>{feedback.comments}</td>

                        <td>
                            <span
                                className={
                                    feedback.employeeTraining.feedbackStatus === "COMPLETED"
                                        ? "status completed"
                                        : feedback.employeeTraining.feedbackStatus === "PENDING"
                                        ? "status pending"
                                        : "status overdue"
                                }
                            >
                                {feedback.employeeTraining.feedbackStatus}
                            </span>
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    );

}

export default FeedbackHistory;