import { useCallback, useEffect, useRef, useState } from 'react';
import { ACTIVITY_MODE_META, ActivityMode, RoutePoint } from '../types/game';
import { playStepSound } from '../utils/sound';

const DEFAULT_CENTER = { lat: -6.175392, lng: 106.827153 }; // Monas, Jakarta fallback

function haversineMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function useStepTracker(
  onMovement: (mode: ActivityMode, meters: number, stepsOverride?: number) => void,
  soundEnabled: boolean
) {
  const [mode, setMode] = useState<ActivityMode>('jalan');
  const [isTracking, setIsTracking] = useState(false);
  const [isSimulatingWalk, setIsSimulatingWalk] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'active' | 'denied' | 'unavailable'>('idle');
  const [currentPosition, setCurrentPosition] = useState<{ lat: number; lng: number }>(DEFAULT_CENTER);
  const [routePath, setRoutePath] = useState<RoutePoint[]>([
    { ...DEFAULT_CENTER, timestamp: Date.now() },
  ]);

  const lastGpsPointRef = useRef<{ lat: number; lng: number } | null>(null);
  const lastStepTimeRef = useRef<number>(0);
  const simBearingRef = useRef<number>(0.45);
  const modeRef = useRef<ActivityMode>(mode);
  const soundRef = useRef<boolean>(soundEnabled);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  // Real GPS Geolocation watcher when tracking is enabled
  useEffect(() => {
    if (!isTracking) {
      setGpsStatus('idle');
      return;
    }
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGpsStatus('unavailable');
      return;
    }

    setGpsStatus('active');
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const nextPt = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setCurrentPosition(nextPt);

        if (lastGpsPointRef.current) {
          const dist = haversineMeters(lastGpsPointRef.current, nextPt);
          // Filter GPS jitter (<1.2m) and unrealistic jumps (>80m in single tick)
          if (dist >= 1.2 && dist <= 80) {
            onMovement(modeRef.current, dist);
            setRoutePath((prev) => [...prev.slice(-140), { ...nextPt, timestamp: Date.now() }]);
            lastGpsPointRef.current = nextPt;
          }
        } else {
          lastGpsPointRef.current = nextPt;
          setRoutePath((prev) => [...prev.slice(-140), { ...nextPt, timestamp: Date.now() }]);
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus('denied');
        } else {
          setGpsStatus('unavailable');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 10000,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [isTracking, onMovement]);

  // Real Android DeviceMotion accelerometer pedometer when tracking is active
  useEffect(() => {
    if (!isTracking || typeof window === 'undefined') return;

    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
      const magnitude = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      const now = Date.now();
      if (magnitude > 12.6 && now - lastStepTimeRef.current > 320) {
        lastStepTimeRef.current = now;
        const meta = ACTIVITY_MODE_META[modeRef.current];
        onMovement(modeRef.current, meta.stepLengthMeters, 1);
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [isTracking, onMovement]);

  // Helper to advance GPS route smoothly for indoor/desktop testing
  const advanceSimulatedRoute = useCallback((meters: number, activeMode: ActivityMode) => {
    simBearingRef.current += (Math.random() - 0.45) * 0.28;
    setCurrentPosition((prev) => {
      const dLat = (meters * Math.cos(simBearingRef.current)) / 111111;
      const dLng =
        (meters * Math.sin(simBearingRef.current)) /
        (111111 * Math.cos((prev.lat * Math.PI) / 180));
      const next = {
        lat: prev.lat + dLat,
        lng: prev.lng + dLng,
      };
      setRoutePath((path) => [...path.slice(-140), { ...next, timestamp: Date.now() }]);
      return next;
    });
    onMovement(activeMode, meters);
    playStepSound(soundRef.current);
  }, [onMovement]);

  // Continuous simulation timer if user toggles Auto-Gerak on desktop/indoors
  useEffect(() => {
    if (!isSimulatingWalk) return;
    const interval = window.setInterval(() => {
      const activeMode = modeRef.current;
      const meters = ACTIVITY_MODE_META[activeMode].simMetersPerTick;
      advanceSimulatedRoute(meters, activeMode);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isSimulatingWalk, advanceSimulatedRoute]);

  const toggleTracking = useCallback(() => {
    setIsTracking((prev) => {
      const next = !prev;
      if (!next) {
        setIsSimulatingWalk(false);
      }
      return next;
    });
  }, []);

  const toggleSimulation = useCallback(() => {
    setIsSimulatingWalk((prev) => {
      const next = !prev;
      if (next) {
        setIsTracking(true);
      }
      return next;
    });
  }, []);

  const resetRoute = useCallback(() => {
    setRoutePath([{ ...currentPosition, timestamp: Date.now() }]);
  }, [currentPosition]);

  return {
    mode,
    setMode,
    isTracking,
    isSimulatingWalk,
    gpsStatus,
    currentPosition,
    routePath,
    toggleTracking,
    toggleSimulation,
    advanceSimulatedRoute,
    resetRoute,
  };
}
