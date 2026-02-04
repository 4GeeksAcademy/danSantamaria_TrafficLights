import { useState } from "react";

const TrafficLights = () => {

    const [activeLight, setActiveLight] = useState(null);

    return (
        <div className="container">
            <div className="box">

                <div
                    className="light red"
                    onClick={() => setActiveLight("red")}
                    style={{
                        opacity: activeLight === "red" ? 1 : 0.3,
                        boxShadow: activeLight === "red" ? "0px 0px 20px red" : "none"
                    }}
                />

                <div
                    className="light yellow"
                    onClick={() => setActiveLight("yellow")}
                    style={{
                        opacity: activeLight === "yellow" ? 1 : 0.3,
                        boxShadow: activeLight === "yellow" ? "0px 0px 20px yellow" : "none"
                    }}
                />

                <div
                    className="light green"
                    onClick={() => setActiveLight("green")}
                    style={{
                        opacity: activeLight === "green" ? 1 : 0.3,
                        boxShadow: activeLight === "green" ? "0px 0px 20px green" : "none"
                    }}
                />

            </div>
        </div>
    );
};

export default TrafficLights;