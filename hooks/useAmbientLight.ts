"use client";

import { useEffect, useMemo, useState } from "react";

type LightingLevel = "bright" | "normal" | "dim" | "unsupported";

interface AmbientLightSensor extends EventTarget {
  illuminance?: number;
  start: () => void;
  stop: () => void;
  addEventListener: EventTarget["addEventListener"];
  removeEventListener: EventTarget["removeEventListener"];
}

type AmbientLightSensorConstructor = new (options?: { frequency?: number }) => AmbientLightSensor;

export const useAmbientLight = () => {
  const [available] = useState(
    () => typeof window !== "undefined" && "AmbientLightSensor" in window,
  );
  const [illuminance, setIlluminance] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!available) return;
    const Sensor = (window as unknown as {
      AmbientLightSensor?: AmbientLightSensorConstructor;
    }).AmbientLightSensor;
    if (!Sensor) return;

    let sensor: AmbientLightSensor | null = null;
    try {
      sensor = new Sensor({ frequency: 1 });
    } catch (err) {
      setTimeout(() => setError((err as Error).message), 0);
      return;
    }

    const handleReading = () => {
      setIlluminance(sensor?.illuminance ?? null);
    };

    const handleError = (event: Event & { error?: Error }) => {
      setError(event.error?.message ?? "Sensor error");
    };

    sensor.addEventListener("reading", handleReading);
    sensor.addEventListener("error", handleError);

    try {
      sensor.start();
    } catch (err) {
      setTimeout(() => setError((err as Error).message), 0);
    }

    return () => {
      sensor?.removeEventListener("reading", handleReading);
      sensor?.removeEventListener("error", handleError);
      try {
        sensor?.stop();
      } catch (err) {
        console.warn("AmbientLightSensor stop failed", err);
      }
    };
  }, [available]);

  const level: LightingLevel = useMemo(() => {
    if (!available || error) return "unsupported";
    if (illuminance == null) return "normal";
    if (illuminance > 500) return "bright";
    if (illuminance < 150) return "dim";
    return "normal";
  }, [available, illuminance, error]);

  return {
    supported: available && !error,
    illuminance,
    level,
    error,
  };
};
