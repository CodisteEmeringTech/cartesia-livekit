import {
  TrackToggle,
  useLocalParticipant,
  useMaybeRoomContext,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useEffect, useState } from "react";
import { Button } from "./button/Button";
import { DeviceSelector } from "./DeviceSelector";
import { MicrophoneOffSVG, MicrophoneOnSVG } from "./ui/icons";
import { AgentMultibandAudioVisualizer } from "./visualization/AgentMultibandAudioVisualizer";

type MicrophoneButtonProps = {
  localMultibandVolume: Float32Array[];
};
export const MicrophoneButton = ({
  localMultibandVolume,
}: MicrophoneButtonProps) => {
  const room = useMaybeRoomContext();
  const localParticipant = useLocalParticipant();
  const [isMuted, setIsMuted] = useState(localParticipant.isMicrophoneEnabled);
  useEffect(() => {
    setIsMuted(localParticipant.isMicrophoneEnabled === false);
  }, [localParticipant.isMicrophoneEnabled]);

  return (
    <div className="relative group">
      <div
        className="microphone-button flex items-center justify-center gap-4 px-6 py-3 rounded-xl text-white font-medium transition-all duration-300"
        onClick={() => {}}
      >
        <TrackToggle
          source={Track.Source.Microphone}
          className={
            "flex items-center justify-center gap-4 h-full " +
            (isMuted ? "opacity-70" : "")
          }
          showIcon={false}
        >
          <div className={`w-6 h-6 rounded-full flex items-center justify-center backdrop-blur-sm ${
            isMuted ? "bg-red-500/40" : "bg-green-500/40"
          }`}>
            {isMuted ? <MicrophoneOffSVG /> : <MicrophoneOnSVG />}
          </div>
          <AgentMultibandAudioVisualizer
            state="speaking"
            barWidth={2}
            minBarHeight={1}
            maxBarHeight={10}
            frequencies={localMultibandVolume}
            gap={1}
          />
          <div className="w-[1px] bg-white/50 h-5"></div>
          <DeviceSelector kind="audioinput" />
        </TrackToggle>
      </div>
    </div>
  );
};
