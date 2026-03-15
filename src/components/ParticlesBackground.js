import React from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

function ParticlesBackground() {

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}

      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -2
      }}

      options={{
        fpsLimit: 60,

        particles: {
          number: {
            value: 70
          },

          color: {
            value: ["#00f7ff", "#ff00ff", "#00ff9d", "#ffaa00"]
          },

          shape: {
            type: "circle"
          },

          opacity: {
            value: 0.7
          },

          size: {
            value: { min: 2, max: 5 }
          },

          links: {
            enable: true,
            distance: 150,
            color: "#00f7ff",
            opacity: 0.4,
            width: 1
          },

          move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            random: false,
            straight: false,
            outModes: {
              default: "out"
            }
          }
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse"
            }
          },
          modes: {
            repulse: {
              distance: 100
            }
          }
        }
      }}
    />
  );
}

export default ParticlesBackground;