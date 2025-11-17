"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type MotionLevel = "low" | "medium" | "high";

const getLevel = (intensity: number): MotionLevel => {
  if (intensity > 18) return "high";
  if (intensity > 9) return "medium";
  return "low";
};

export const useMotion = () => {
  const [supported] = useState(
    () => typeof window !== "undefined" && "DeviceMotionEvent" in window,
  );
  const [granted, setGranted] = useState(() => {
    if (typeof window === "undefined") return false;
    const DeviceMotion = window.DeviceMotionEvent as typeof window.DeviceMotionEvent & {
      requestPermission?: () => Promise<PermissionState>;
    };
    if (!DeviceMotion) return false;
    return typeof DeviceMotion.requestPermission !== "function";
  });
  const [intensity, setIntensity] = useState(0);

  const requestAccess = useCallback(async () => {
    if (typeof window === "undefined") return false;
    const DeviceMotion = window.DeviceMotionEvent as typeof window.DeviceMotionEvent & {
      requestPermission?: () => Promise<PermissionState>;
    };
    if (!DeviceMotion) return false;

    // iOS requires an explicit permission request.
    if (typeof DeviceMotion.requestPermission === "function") {
      try {
        const permission = await DeviceMotion.requestPermission();
        const allowed = permission === "granted";
        setGranted(allowed);
        return allowed;
      } catch (error) {
        console.error("Motion permission denied", error);
        setGranted(false);
        return false;
      }
    }

    setGranted(true);
    return true;
  }, []);

  useEffect(() => {
    if (!supported || !granted) return;

    const handleMotion = (event: DeviceMotionEvent) => {
      const accel = event.accelerationIncludingGravity;
      if (!accel) return;
      const x = accel.x ?? 0;
      const y = accel.y ?? 0;
      const z = accel.z ?? 0;
      const total = Math.sqrt(x * x + y * y + z * z);
      setIntensity(Number(total.toFixed(2)));
    };

    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, [supported, granted]);

  const level = useMemo(() => getLevel(intensity), [intensity]);

  return {
    supported,
    granted,
    requestAccess,
    level,
    intensity,
  };
};
