import React from "react";
import Tilt from "react-parallax-tilt";

function TiltCard({ icon, title, description }) {
  return (
    <Tilt
      glareEnable={true}
      glareMaxOpacity={0.4}
      scale={1.05}
      transitionSpeed={2500}
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      className="tilt-wrapper"
    >
      <div className="tilt-card text-center">
        <div className="card-icon mb-3">{icon}</div>
        <h4 className="text-info mb-2">{title}</h4>
        <p className="text-light">{description}</p>
      </div>
    </Tilt>
  );
}

export default TiltCard;