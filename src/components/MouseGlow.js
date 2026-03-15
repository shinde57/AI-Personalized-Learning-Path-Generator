import React, { useEffect } from "react";

function MouseGlow() {
  useEffect(() => {
    const moveGlow = (e) => {
      const glow = document.getElementById("cursor-glow");
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  return <div id="cursor-glow"></div>;
}

export default MouseGlow;