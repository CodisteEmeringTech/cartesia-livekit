import { AgentState } from "@livekit/components-react";
import { useEffect, useState } from "react";

type AgentMultibandAudioVisualizerProps = {
  state: AgentState;
  barWidth: number;
  minBarHeight: number;
  maxBarHeight: number;
  frequencies: Float32Array[] | number[][];
  gap: number;
};

export const AgentMultibandAudioVisualizer = ({
  state,
  barWidth,
  minBarHeight,
  maxBarHeight,
  frequencies,
  gap,
}: AgentMultibandAudioVisualizerProps) => {
  const summedFrequencies = frequencies.map((bandFrequencies) => {
    const sum = (bandFrequencies as number[]).reduce((a, b) => a + b, 0);
    return Math.sqrt(sum / bandFrequencies.length);
  });

  const [thinkingIndex, setThinkingIndex] = useState(
    Math.floor(summedFrequencies.length / 2)
  );
  const [thinkingDirection, setThinkingDirection] = useState<"left" | "right">(
    "right"
  );

  useEffect(() => {
    if (state !== "thinking") {
      setThinkingIndex(Math.floor(summedFrequencies.length / 2));
      return;
    }
    const timeout = setTimeout(() => {
      if (thinkingDirection === "right") {
        if (thinkingIndex === summedFrequencies.length - 1) {
          setThinkingDirection("left");
          setThinkingIndex((prev) => prev - 1);
        } else {
          setThinkingIndex((prev) => prev + 1);
        }
      } else {
        if (thinkingIndex === 0) {
          setThinkingDirection("right");
          setThinkingIndex((prev) => prev + 1);
        } else {
          setThinkingIndex((prev) => prev - 1);
        }
      }
    }, 200);

    return () => clearTimeout(timeout);
  }, [state, summedFrequencies.length, thinkingDirection, thinkingIndex]);

  return (
    <div
      className={`${
        state === "disconnected" ? "opacity-30" : ""
      } flex flex-row items-center`}
      style={{
        gap: gap + "px",
      }}
    >
      {summedFrequencies.map((frequency, index) => {
        const isCenter = index === Math.floor(summedFrequencies.length / 2);
        const isThinking = state === "thinking" && index === thinkingIndex;
        const height = minBarHeight + frequency * (maxBarHeight - minBarHeight);
        
        return (
          <div
            key={"frequency-" + index}
            className={`transition-all duration-300 ease-out rounded-full backdrop-blur-sm ${
              isCenter && state === "listening" 
                ? "animate-pulse bg-gradient-to-t from-pink-300 via-purple-400 to-cyan-400 glow-effect" 
                : isThinking
                ? "bg-gradient-to-t from-pink-400 via-purple-500 to-pink-300 pulse-glow"
                : "bg-gradient-to-t from-pink-200 via-purple-300 to-cyan-300"
            }`}
            style={{
              height: height + "px",
              width: barWidth + "px",
              boxShadow: isCenter || isThinking 
                ? "0 0 20px rgba(236, 100, 83, 0.6), 0 0 40px rgba(168, 85, 247, 0.4)" 
                : "0 0 10px rgba(236, 100, 83, 0.3), 0 0 20px rgba(168, 85, 247, 0.2)"
            }}
          />
        );
      })}
    </div>
  );
};
