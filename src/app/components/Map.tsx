"use client";

import dynamic from "next/dynamic";

// Dynamically import the entire map component to avoid SSR issues
const LeafletMapComponent = dynamic(
  () => import("./LeafletMapComponent"),
  { 
    ssr: false,
    loading: () => (
      <div className="relative z-0 h-96 w-full bg-gray-200 flex items-center justify-center">
        <div className="text-gray-500">Loading map...</div>
      </div>
    )
  }
);

export default function LeafletMap(props: any) {
    return <LeafletMapComponent {...props} />;
}