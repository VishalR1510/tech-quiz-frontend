
import { useEffect, useRef } from "react";

function DisplayBanner() {
  const adContainerRef = useRef(null);

  useEffect(() => {
    const container = adContainerRef.current;

    if (!container) return;

    // 1. Configure the Adsterra banner
    const configScript = document.createElement("script");

    configScript.textContent = `
      window.atOptions = {
        'key': '854f9300377e2f2494e7b912ccf4ca11',
        'format': 'iframe',
        'height': 250,
        'width': 300,
        'params': {}
      };
    `;

    // 2. Load the Adsterra script
    const adScript = document.createElement("script");

    adScript.src =
      "https://bauval.org/22/854f9300377e2f2494e7b912ccf4ca11";

    adScript.setAttribute("data-cfasync", "false");

    // 3. Insert scripts in order
    container.appendChild(configScript);
    container.appendChild(adScript);

    // 4. Cleanup
    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="flex justify-center my-6">
      <div
        ref={adContainerRef}
        className="w-75 h-62.5"
      />
    </div>
  );
}

export default DisplayBanner;