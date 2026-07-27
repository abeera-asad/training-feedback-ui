import { useState } from "react";
import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";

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

        if (

            feedback.employeeTrainingId === "" ||

            feedback.trainingRelevance === "" ||

            feedback.performanceImprovement === "" ||

            feedback.overallEffectiveness === ""

        ) {

            alert("Please fill all mandatory fields.");

            return;

        }

        api.post("/feedback", feedback)

            .then(() => {

                alert("Feedback submitted successfully!");

                setFeedback({

                    employeeTrainingId: "",

                    trainingRelevance: "",

                    appliedLearning: "",

                    performanceImprovement: "",

                    behavioralChange: "",

                    overallEffectiveness: "",

                    comments: ""

                });

            })

            .catch((error) => {

                console.log(error);

                alert("Unable to submit feedback.");

            });

    };

    return (

        <>

            <PageHeader

                title="Submit Feedback"

            />

            <ContentCard>

                <div className="form-container">

                    <div className="form-group">

                        <label>Employee Training ID</label>

                        <input

                            type="number"

                            name="employeeTrainingId"

                            placeholder="Employee Training ID"

                            value={feedback.employeeTrainingId}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="form-group">

                        <label>Training Relevance (1-5)</label>

                        <select

                            name="trainingRelevance"

                            value={feedback.trainingRelevance}

                            onChange={handleChange}

                        >

                            <option value="">Select Rating</option>

                            <option value="1">1</option>

                            <option value="2">2</option>

                            <option value="3">3</option>

                            <option value="4">4</option>

                            <option value="5">5</option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Applied Learning</label>

                        <input

                            name="appliedLearning"

                            placeholder="Applied Learning"

                            value={feedback.appliedLearning}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="form-group">

                        <label>Performance Improvement (1-5)</label>

                        <select

                            name="performanceImprovement"

                            value={feedback.performanceImprovement}

                            onChange={handleChange}

                        >

                            <option value="">Select Rating</option>

                            <option value="1">1</option>

                            <option value="2">2</option>

                            <option value="3">3</option>

                            <option value="4">4</option>

                            <option value="5">5</option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Behavioral Change</label>

                        <input

                            name="behavioralChange"

                            placeholder="Behavioral Change"

                            value={feedback.behavioralChange}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="form-group">

                        <label>Overall Effectiveness (1-5)</label>

                        <select

                            name="overallEffectiveness"

                            value={feedback.overallEffectiveness}

                            onChange={handleChange}

                        >

                            <option value="">Select Rating</option>

                            <option value="1">1</option>

                            <option value="2">2</option>

                            <option value="3">3</option>

                            <option value="4">4</option>

                            <option value="5">5</option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Comments</label>

                        <textarea

                            name="comments"

                            rows="5"

                            placeholder="Enter comments..."

                            value={feedback.comments}

                            onChange={handleChange}

                        />

                    </div>

                    <button

                        className="primary-btn"

                        onClick={submitFeedback}

                    >

                        Submit Feedback

                    </button>

                </div>

            </ContentCard>

        </>

    );

}

export default Feedback;