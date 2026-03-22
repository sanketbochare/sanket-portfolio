// src/components/MouseGlow.jsx
import { useEffect, useRef } from "react";

const MouseGlow = () => {
  const blobRef = useRef(null);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const { clientX, clientY } = e;
      
      if (blobRef.current) {
        // The animate API gives it a smooth, trailing "catch-up" effect
        blobRef.current.animate(
          {
            left: `${clientX}px`,
            top: `${clientY}px`,
          },
          { duration: 3000, fill: "forwards" }
        );
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div
      ref={blobRef}
      className="fixed top-1/2 left-1/2 pointer-events-none z-0 w-[350px] h-[350px] bg-[#ff8c00]/15 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen transition-opacity duration-300"
    />
  );
};

export default MouseGlow;