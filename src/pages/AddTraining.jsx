import { useState } from "react";

import api from "../services/api";

import "../App.css";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";

function AddTraining() {

    const [training, setTraining] = useState({

        trainingName: "",

        completionDate: ""

    });

    const handleChange = (e) => {

        setTraining({

            ...training,

            [e.target.name]: e.target.value

        });

    };

    const saveTraining = () => {

        if (

            training.trainingName === "" ||

            training.completionDate === ""

        ) {

            alert("Please fill all fields.");

            return;

        }

        api.post("/training", training)

            .then(() => {

                alert("Training added successfully!");

                setTraining({

                    trainingName: "",

                    completionDate: ""

                });

            })

            .catch(console.log);

    };

    return (

        <>

            <PageHeader
                title="Add Training"
            />

            <ContentCard>

                <div className="form-container">

                    <div className="form-group">

                        <label>Training Name</label>

                        <input

                            name="trainingName"

                            placeholder="Training Name"

                            value={training.trainingName}

                            onChange={handleChange}

                        />

                    </div>

                    <div className="form-group">

                        <label>Completion Date</label>

                        <input

                            type="date"

                            name="completionDate"

                            value={training.completionDate}

                            onChange={handleChange}

                        />

                    </div>

                    <button
                        className="primary-btn"
                        onClick={saveTraining}
                    >
                        Save Training
                    </button>

                </div>

            </ContentCard>

        </>

    );

}

export default AddTraining;