import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

import api from "../services/api";

import PageHeader from "../components/PageHeader";
import ContentCard from "../components/ContentCard";

import "../App.css";

function Trainings() {

    const [trainings, setTrainings] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadTrainings();

    }, []);

    const loadTrainings = () => {

        api.get("/training/all")

            .then((response) => {

                setTrainings(response.data);

            })

            .catch(console.log);

    };

    const filteredTrainings = trainings.filter(training =>

        training.trainingName.toLowerCase().includes(search.toLowerCase()) ||

        training.completionDate.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <>

            <PageHeader
                title="Trainings"
                buttonText="Add Training"
            />

            <ContentCard>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "25px"
                    }}
                >

                    <div>

                        <h3>Total Trainings</h3>

                        <p style={{ color: "#64748B" }}>
                            {trainings.length} Available Trainings
                        </p>

                    </div>

                    <div
                        style={{
                            position: "relative"
                        }}
                    >

                        <FaSearch
                            style={{
                                position: "absolute",
                                left: "15px",
                                top: "15px",
                                color: "#94A3B8"
                            }}
                        />

                        <input

                            className="search-box"

                            placeholder="Search Training..."

                            value={search}

                            onChange={(e) =>
                                setSearch(e.target.value)
                            }

                            style={{
                                paddingLeft: "42px"
                            }}

                        />

                    </div>

                </div>

                <table className="data-table">

                    <thead>

                    <tr>

                        <th>Training Name</th>

                        <th>Completion Date</th>

                    </tr>

                    </thead>

                    <tbody>

                    {filteredTrainings.map(training => (

                        <tr key={training.id}>

                            <td>{training.trainingName}</td>

                            <td>{training.completionDate}</td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </ContentCard>

        </>

    );

}

export default Trainings;