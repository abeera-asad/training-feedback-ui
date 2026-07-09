import { useState } from "react";
import axios from "axios";
import "../App.css";

function Feedback() {

    const [feedback, setFeedback] = useState({
        employeeTrainingId: "",
        trainingRelevance: "",
        appliedLearning: "",
        performanceImprovement: "",
        behavioralChange: "",
        overallEffectiveness: "",
        comments: ""
    });

    const handleChange = (e) => {

        setFeedback({
            ...feedback,
            [e.target.name]: e.target.value
        });

    };

    const submitFeedback = () => {

        axios.post("http://localhost:8080/feedback", feedback)
            .then(() => {
                alert("Feedback Submitted Successfully!");
            })
            .catch((error) => {
                console.log(error);
                alert("Failed to submit feedback");
            });

    };

    return (

        <div className="container">

            <h1>Submit Feedback</h1>

            <input
                type="number"
                name="employeeTrainingId"
                placeholder="Employee Training ID"
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="trainingRelevance"
                placeholder="Training Relevance (1-5)"
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="text"
                name="appliedLearning"
                placeholder="Applied Learning"
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="performanceImprovement"
                placeholder="Performance Improvement (1-5)"
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="text"
                name="behavioralChange"
                placeholder="Behavioral Change"
                onChange={handleChange}
            />

            <br /><br />

            <input
                type="number"
                name="overallEffectiveness"
                placeholder="Overall Effectiveness (1-5)"
                onChange={handleChange}
            />

            <br /><br />

            <textarea
                name="comments"
                placeholder="Comments"
                onChange={handleChange}
            />

            <br /><br />

            <button onClick={submitFeedback}>
                Submit Feedback
            </button>

        </div>

    );

}

export default Feedback;