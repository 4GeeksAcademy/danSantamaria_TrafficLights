import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import fondo from "../../img/fondoF1.jpg";
import TrafficLights from "./TrafficLights";

//create your first component
const Home = () => {
	return (  
		<body style={{
			backgroundImage: `url(${fondo})`,
			backgroundSize: "cover",
			backgroundPosition: "center",
			backgroundRepeat: "no-repeat",
			minHeight: "100vh"
		}}>
			<TrafficLights/>	
		</body>		
			
		
	);
};

export default Home;