import { X, CirclePause, RotateCcw } from "lucide-react";
import { useState } from "react";

export function UploadProgress() {
  const [isPaused, setIsPaused] = useState(false);
  const handlePause = () => {
    setIsPaused(!isPaused);
  };
  return (
    <div
      className="w-full rounded-lg border px-4 py-2 flex flex-col justify-between"
      style={{
        height: "auto",
        borderColor: "#D3EBDC",
        borderWidth: "0.5px",
        background: "linear-gradient(90deg, #D3EBDC 0%, #D7FFE9 100%)",
      }}
    >
      {/* Top Row */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-emerald-700">
          Uploading
          <br />
          <span className="text-gray-600 ml-1 text-xs">
            48% · Seconds remaining
          </span>
        </p>

        <div className="flex items-center gap-2">
          <button
            className="text-gray-500 cursor-pointer"
            onClick={handlePause}
          >
            {isPaused ? (
              <CirclePause className="w-4 h-4 " />
            ) : (
              <RotateCcw className="w-4 h-4 " />
            )}
          </button>
          <button className="cursor-pointer">
            <X className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden mt-2">
        <div
          className="h-full bg-emerald-500 rounded-full"
          style={{ width: "48%" }}
        />
      </div>
    </div>
  );
}
