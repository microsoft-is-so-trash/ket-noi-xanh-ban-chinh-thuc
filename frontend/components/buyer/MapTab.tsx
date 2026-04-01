"use client";
import dynamic from 'next/dynamic';

const MapWithNoSSR = dynamic(
  () => import('./MapComponent'),
  { 
    ssr: false,
    loading: () => <div className="w-full h-full bg-gray-100 animate-pulse flex items-center justify-center text-gray-400">Đang tải bản đồ...</div>
  }
);

export default function MapTab() {
  return (
    <div className="w-full h-full relative z-0">
      <MapWithNoSSR />
    </div>
  );
}
