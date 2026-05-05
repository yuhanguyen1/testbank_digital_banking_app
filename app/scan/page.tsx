"use client";

import jsQR from "jsqr";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

type CameraState =
  | "idle"
  | "starting"
  | "active"
  | "denied"
  | "unsupported"
  | "error";

type Detected = {
  data: string;
  parsed: { merchant?: string; amount?: string; raw: string };
};

function parsePayload(raw: string): Detected["parsed"] {
  try {
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      const url = new URL(raw);
      return {
        merchant: url.hostname,
        amount: url.searchParams.get("amount") ?? undefined,
        raw,
      };
    }
    if (raw.includes("|")) {
      const [merchant, amount] = raw.split("|");
      return { merchant, amount, raw };
    }
  } catch {}
  return { raw };
}

export default function ScanPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cameraState, setCameraState] = useState<CameraState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [detected, setDetected] = useState<Detected | null>(null);
  const [flash, setFlash] = useState(false);
  const [flashSupported, setFlashSupported] = useState(false);

  const stopStream = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const startCamera = useCallback(async () => {
    if (typeof window === "undefined") return;

    // Secure-context check FIRST — on insecure origins, navigator.mediaDevices
    // is often undefined, which would otherwise show a misleading "API unavailable" error.
    if (!window.isSecureContext) {
      setCameraState("unsupported");
      setErrorMsg(
        `Camera requires a secure context. You're on ${window.location.protocol}//${window.location.host}. Use https:// (run \`npm run dev:secure\`) or open via localhost.`,
      );
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraState("unsupported");
      setErrorMsg(
        "navigator.mediaDevices.getUserMedia isn't available in this browser.",
      );
      return;
    }

    setCameraState("starting");
    setErrorMsg("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;

      const track = stream.getVideoTracks()[0];
      const caps = (track.getCapabilities?.() ?? {}) as { torch?: boolean };
      setFlashSupported(!!caps.torch);

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        video.setAttribute("playsinline", "true");
        await video.play().catch(() => undefined);
      }
      setCameraState("active");
    } catch (err) {
      const e = err as DOMException;
      if (e?.name === "NotAllowedError" || e?.name === "PermissionDeniedError") {
        setCameraState("denied");
      } else if (
        e?.name === "NotFoundError" ||
        e?.name === "DevicesNotFoundError"
      ) {
        setCameraState("unsupported");
        setErrorMsg("No camera was found on this device.");
      } else {
        setCameraState("error");
        setErrorMsg(e?.message ?? "Failed to start camera.");
      }
    }
  }, []);

  // Mount: start camera. Unmount: stop stream.
  useEffect(() => {
    startCamera();
    return stopStream;
  }, [startCamera, stopStream]);

  // Scanning loop — only run when active and not yet detected.
  useEffect(() => {
    if (cameraState !== "active" || detected) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      if (video.readyState >= 2 && video.videoWidth > 0) {
        // Downscale to ~480px wide for performance.
        const targetW = 480;
        const scale = Math.min(1, targetW / video.videoWidth);
        canvas.width = video.videoWidth * scale;
        canvas.height = video.videoHeight * scale;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(
          0,
          0,
          canvas.width,
          canvas.height,
        );
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });
        if (code?.data) {
          setDetected({ data: code.data, parsed: parsePayload(code.data) });
          if (typeof navigator !== "undefined" && "vibrate" in navigator) {
            navigator.vibrate?.(60);
          }
          return;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [cameraState, detected]);

  const toggleFlash = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track || !flashSupported) {
      setFlash((v) => !v); // visual-only fallback
      return;
    }
    const next = !flash;
    try {
      await track.applyConstraints({
        advanced: [{ torch: next } as MediaTrackConstraintSet],
      });
      setFlash(next);
    } catch {
      setFlash((v) => !v);
    }
  };

  const rescan = () => {
    setDetected(null);
    if (cameraState !== "active") void startCamera();
  };

  const proceedToPay = () => {
    stopStream();
    const params = new URLSearchParams({ mode: "pay" });
    if (detected?.parsed.merchant) {
      params.set("to", detected.parsed.merchant);
    }
    if (detected?.parsed.amount) {
      params.set("amount", detected.parsed.amount);
    }
    router.push(`/transfer?${params.toString()}`);
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = url;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to load image"));
      });
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height);
      const code = jsQR(data.data, data.width, data.height, {
        inversionAttempts: "attemptBoth",
      });
      URL.revokeObjectURL(url);
      if (code?.data) {
        setDetected({ data: code.data, parsed: parsePayload(code.data) });
      } else {
        setErrorMsg("No QR code detected in that image.");
        setTimeout(() => setErrorMsg(""), 2500);
      }
    } catch (err) {
      setErrorMsg((err as Error).message);
      setTimeout(() => setErrorMsg(""), 2500);
    }
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-zinc-900 relative">
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-sm h-16 pt-2">
        <button
          type="button"
          onClick={() => {
            stopStream();
            router.back();
          }}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors"
          aria-label="Back"
        >
          <Icon name="arrow_back" />
        </button>
        <h1 className="font-h3 text-h3 text-white">Scan QR Code</h1>
        <button
          type="button"
          onClick={toggleFlash}
          disabled={cameraState !== "active"}
          className={`w-12 h-12 flex items-center justify-center rounded-full backdrop-blur-sm transition-colors disabled:opacity-50 ${
            flash
              ? "bg-primary-container text-on-primary-container"
              : "bg-black/40 text-white hover:bg-black/60"
          }`}
          aria-label={flash ? "Turn flash off" : "Turn flash on"}
          title={
            !flashSupported && cameraState === "active"
              ? "Flash not supported on this device"
              : flash
                ? "Turn flash off"
                : "Turn flash on"
          }
        >
          <Icon name="flash_on" filled={flash} />
        </button>
      </header>

      <main className="flex-grow relative w-full h-full flex items-center justify-center">
        {/* Live video feed */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover bg-black"
        />
        {/* Hidden canvas used to grab frames for jsQR */}
        <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

        {/* Camera unavailable overlay */}
        {(cameraState === "denied" ||
          cameraState === "unsupported" ||
          cameraState === "error") && (
          <div className="absolute inset-0 bg-black/85 z-20 flex items-center justify-center px-md">
            <div className="bg-surface-container-lowest rounded-xl p-md max-w-sm text-center shadow-card">
              <div className="w-14 h-14 rounded-full bg-error-container/40 mx-auto flex items-center justify-center mb-sm text-error">
                <Icon
                  name={
                    cameraState === "denied" ? "videocam_off" : "no_photography"
                  }
                  className="text-[32px]"
                />
              </div>
              <h2 className="font-h3 text-h3 text-on-surface mb-1">
                {cameraState === "denied"
                  ? "Camera permission needed"
                  : "Camera unavailable"}
              </h2>
              <p className="font-body text-body text-text-secondary mb-md">
                {cameraState === "denied"
                  ? "Allow camera access in your browser settings, then tap retry. Or upload a QR image instead."
                  : errorMsg ||
                    "We couldn't access a camera on this device."}
              </p>
              <div className="flex gap-sm">
                <button
                  type="button"
                  onClick={startCamera}
                  className="flex-1 h-11 bg-primary-container text-on-primary-container font-button text-button rounded-lg hover:bg-action-green-hover transition-colors"
                >
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 h-11 border border-border-light text-text-secondary font-button text-button rounded-lg hover:bg-surface-container-low transition-colors"
                >
                  Upload image
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Starting spinner */}
        {cameraState === "starting" && (
          <div className="z-10 text-white text-center">
            <Icon
              name="autorenew"
              className="text-[40px] inline-block animate-spin"
            />
            <p className="font-body text-body mt-2">Starting camera…</p>
          </div>
        )}

        {/* Scan frame overlay */}
        {!detected && (
          <div className="relative w-64 h-64 z-10 scan-overlay rounded-lg pointer-events-none">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary-container rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary-container rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary-container rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary-container rounded-br-lg" />
            {cameraState === "active" && (
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary-container shadow-[0_0_8px_2px_rgba(135,230,75,0.6)] scan-line" />
            )}
          </div>
        )}

        {/* Bottom action area */}
        <div className="absolute bottom-24 w-full flex flex-col items-center gap-sm z-20 px-md">
          {!detected ? (
            <>
              <p className="font-body text-body text-white text-center bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm">
                Position the QR code within the frame
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
              >
                <Icon name="photo_library" className="text-xl" />
                <span className="font-button text-button">
                  Upload from Gallery
                </span>
              </button>
              {errorMsg && cameraState === "active" && (
                <div className="bg-error-container text-on-error-container px-4 py-2 rounded-full font-caption text-caption">
                  {errorMsg}
                </div>
              )}
            </>
          ) : (
            <div className="bg-surface-container-lowest rounded-xl p-md w-full max-w-sm shadow-card-hover">
              <div className="flex items-center gap-3 mb-sm">
                <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container">
                  <Icon name="qr_code_2" filled />
                </div>
                <div className="min-w-0">
                  <p className="font-h3 text-body text-on-surface truncate">
                    {detected.parsed.merchant ?? "QR Code Detected"}
                  </p>
                  <p className="font-caption text-caption text-text-secondary truncate">
                    {detected.parsed.amount
                      ? `Amount: $${detected.parsed.amount}`
                      : detected.data.length > 60
                        ? `${detected.data.slice(0, 60)}…`
                        : detected.data}
                  </p>
                </div>
              </div>
              <div className="flex gap-sm">
                <button
                  type="button"
                  onClick={rescan}
                  className="flex-1 h-11 bg-transparent border border-border-light text-text-secondary font-button text-button rounded-lg hover:bg-surface-container-low transition-colors"
                >
                  Scan Again
                </button>
                <button
                  type="button"
                  onClick={proceedToPay}
                  className="flex-1 h-11 bg-primary-container text-on-primary-container font-button text-button rounded-lg hover:bg-action-green-hover shadow-card transition-all flex items-center justify-center gap-1"
                >
                  <Icon name="payments" /> Pay
                </button>
              </div>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
      </main>
    </div>
  );
}
