import React, { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { LocateFixed, MapPin, WifiOff } from 'lucide-react';
import { ACTIVITY_MODE_META, ActivityMode, RoutePoint } from '../types/game';

interface GoogleStepMapProps {
  currentPosition: { lat: number; lng: number };
  routePath: RoutePoint[];
  mode: ActivityMode;
  isTracking: boolean;
  isOnline: boolean;
  gpsStatus: 'idle' | 'active' | 'denied' | 'unavailable';
  quotaExceeded: boolean;
}

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

const RoutePolylineOverlay: React.FC<{ routePath: RoutePoint[]; color: string }> = ({
  routePath,
  color,
}) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const polylineRef = useRef<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map || !mapsLib) return;

    if (!polylineRef.current) {
      polylineRef.current = new mapsLib.Polyline({
        path: routePath.map((p) => ({ lat: p.lat, lng: p.lng })),
        geodesic: true,
        strokeColor: color,
        strokeOpacity: 0.9,
        strokeWeight: 5,
      });
      polylineRef.current.setMap(map);
    } else {
      polylineRef.current.setOptions({ strokeColor: color });
      polylineRef.current.setPath(routePath.map((p) => ({ lat: p.lat, lng: p.lng })));
    }
  }, [map, mapsLib, routePath, color]);

  useEffect(() => {
    return () => {
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
        polylineRef.current = null;
      }
    };
  }, []);

  return null;
};

const CameraFollower: React.FC<{
  position: { lat: number; lng: number };
  follow: boolean;
}> = ({ position, follow }) => {
  const map = useMap();
  useEffect(() => {
    if (map && follow) {
      map.panTo(position);
    }
  }, [map, position, follow]);
  return null;
};

const OfflineRouteCanvas: React.FC<{
  routePath: RoutePoint[];
  currentPosition: { lat: number; lng: number };
  reason: string;
}> = ({ routePath, currentPosition, reason }) => {
  const lats = routePath.map((p) => p.lat);
  const lngs = routePath.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const spanLat = Math.max(maxLat - minLat, 0.0005);
  const spanLng = Math.max(maxLng - minLng, 0.0005);

  const points = routePath
    .map((pt) => {
      const x = 20 + ((pt.lng - minLng) / spanLng) * 260;
      const y = 140 - ((pt.lat - minLat) / spanLat) * 100;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const lastPt = routePath[routePath.length - 1] || currentPosition;
  const cx = 20 + ((lastPt.lng - minLng) / spanLng) * 260;
  const cy = 140 - ((lastPt.lat - minLat) / spanLat) * 100;

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      <svg viewBox="0 0 300 180" className="h-full w-full" aria-label="Peta Rute Offline">
        <defs>
          <pattern id="offline-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="300" height="180" fill="url(#offline-grid)" className="text-slate-500" />
        {routePath.length > 1 && (
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        )}
        <circle cx={cx} cy={cy} r="10" fill="var(--accent)" fillOpacity="0.22" />
        <circle cx={cx} cy={cy} r="5" fill="var(--accent)" stroke="#ffffff" strokeWidth="2" />
      </svg>

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 rounded-lg bg-white/90 dark:bg-slate-950/90 px-2.5 py-1.5 text-slate-700 dark:text-slate-200 shadow-xs backdrop-blur-sm">
          <WifiOff className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
          <span className="font-medium truncate">{reason}</span>
        </div>
        <span className="font-mono-num rounded-lg bg-white/90 dark:bg-slate-950/90 px-2 py-1 text-[11px] text-slate-600 dark:text-slate-300 shadow-xs">
          {currentPosition.lat.toFixed(4)}, {currentPosition.lng.toFixed(4)}
        </span>
      </div>
    </div>
  );
};

export const GoogleStepMap: React.FC<GoogleStepMapProps> = ({
  currentPosition,
  routePath,
  mode,
  isTracking,
  isOnline,
  gpsStatus,
  quotaExceeded,
}) => {
  const [followCamera, setFollowCamera] = useState(true);
  const modeColor =
    mode === 'lari' ? '#e11d48' : mode === 'jogging' ? '#d97706' : '#059669';

  const canRenderGoogleMap = isOnline && Boolean(GOOGLE_MAPS_API_KEY) && !quotaExceeded;

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Peta Langkah Google Maps
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isTracking
              ? `Pelacakan ${ACTIVITY_MODE_META[mode].shortLabel} aktif · GPS ${gpsStatus === 'active' ? 'Tersambung' : gpsStatus === 'denied' ? 'Izin Ditolak (Simulasi Siap)' : 'Siaga'}`
              : 'Otomatis mencatat rute GPS & mode offline'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFollowCamera((v) => !v)}
          className="min-h-[40px] flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
        >
          <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{followCamera ? 'Ikuti Posisi' : 'Peta Bebas'}</span>
        </button>
      </div>

      {canRenderGoogleMap ? (
        <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="id" region="ID">
            <GoogleMap
              defaultCenter={currentPosition}
              defaultZoom={17}
              mapId="DEMO_MAP_ID"
              gestureHandling="greedy"
              disableDefaultUI
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <CameraFollower position={currentPosition} follow={followCamera} />
              <RoutePolylineOverlay routePath={routePath} color={modeColor} />
              <AdvancedMarker position={currentPosition} title="Posisi Langkah Anda">
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md"
                  style={{ backgroundColor: modeColor }}
                >
                  <MapPin className="h-4 w-4 text-white" aria-hidden="true" />
                </div>
              </AdvancedMarker>
            </GoogleMap>
          </APIProvider>
        </div>
      ) : (
        <OfflineRouteCanvas
          routePath={routePath}
          currentPosition={currentPosition}
          reason={
            !isOnline
              ? 'Mode Offline — Pelacakan tetap berjalan'
              : quotaExceeded
                ? 'Peta Offline Cadangan Aktif'
                : 'Mode Peta Lokal Aktif'
          }
        />
      )}
    </section>
  );
};
