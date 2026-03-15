import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function NeonParticles() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      init={particlesInit}
      options={{
        background: { color: "transparent" },
        particles: {
          number: { value: 80 },
          color: { value: "#00f7ff" },
          links: {
            enable: true,
            color: "#00f7ff",
            distance: 150,
            opacity: 0.5
          },
          move: { enable: true, speed: 1.5 },
          size: { value: { min: 1, max: 3 } },
          opacity: { value: 0.6 }
        }
      }}
      style={{
        position: "fixed",
        width: "100%",
        height: "100%",
        zIndex: "-2"
      }}
    />
  );
}

export default NeonParticles;