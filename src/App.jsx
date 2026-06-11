import { useState } from "react";

function App() {
  const [color, setColor] = useState("blue");

  const colors = [
    "red",
    "green",
    "blue",
    "purple",
    "pink",
    "yellow",
    "orange",
    "black",
    "gray",
    "teal",
    "indigo",
    "olive",
  ];

  return (
    <div
      className="w-screen h-screen duration-500"
      style={{ backgroundColor: color }}
    >
      {/* Bottom Floating Panel */}
      <div className="fixed flex justify-center bottom-10 inset-x-0 px-4">
        
        <div
          className="
            flex flex-wrap justify-center gap-4
            bg-white
            px-6 py-5
            rounded-3xl
            shadow-2xl
            max-w-5xl
          "
        >
          {colors.map((clr) => (
            <button
              key={clr}
              onClick={() => setColor(clr)}
              className="
                outline-none
                px-6 py-2
                rounded-full
                text-white
                font-semibold
                shadow-lg
                hover:scale-110
                active:scale-95
                transition-all
                duration-300
              "
              style={{
                backgroundColor: clr,
                color: clr === "yellow" ? "black" : "white",
              }}
            >
              {clr.charAt(0).toUpperCase() + clr.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;