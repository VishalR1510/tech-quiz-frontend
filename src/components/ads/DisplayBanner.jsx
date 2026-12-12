
import { useEffect, useRef } from "react";

function DisplayBanner() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // Adsterra configuration
    const configScript = document.createElement("script");

    configScript.textContent = `
      window.atOptions = {
        key: '854f9300377e2f2494e7b912ccf4ca11',
        format: 'iframe',
        height: 250,
        width: 300,
        params: {}
      };
    `;

    // Adsterra external script
    const adScript = document.createElement("script");

    adScript.src =
      "https://bauval.org/22/854f9300377e2f2494e7b912ccf4ca11";

    adScript.async = true;
    adScript.setAttribute("data-cfasync", "false");

    adScript.onerror = () => {
      console.error("Adsterra banner script failed to load.");
    };

    container.appendChild(configScript);
    container.appendChild(adScript);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="flex justify-center my-6">
      <div
        ref={containerRef}
        style={{
          width: "300px",
          height: "250px",
          minWidth: "300px",
          minHeight: "250px"
        }}
      />
    </div>
  );
}

export default DisplayBanner;
