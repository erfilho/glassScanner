import { useRef } from "react";
import { ScannerOverlay } from "./ScannerOverlay";

interface Props {
  onCapture: (image: string) => void;
}

export function Camera({ onCapture }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
        },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error(error);
    }
  }

  function captureFrame() {
    const video = videoRef.current;

    if (!video) return;

    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/png");

    onCapture(image);
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <video ref={videoRef} autoPlay playsInline className="w-full rounded" />
        <ScannerOverlay />
      </div>
      <button
        onClick={startCamera}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Start Camera
      </button>

      <button
        onClick={captureFrame}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Scan
      </button>
    </div>
  );
}
