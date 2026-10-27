import { Html } from "@react-three/drei";

export default function ModelLoadingFallback() {
  return (
    <Html center>
      <span
        role="status"
        className="whitespace-nowrap rounded-full bg-white/90 px-4 py-2 text-sm text-gray-600 shadow"
      >
        Loading 3D model…
      </span>
    </Html>
  );
}
