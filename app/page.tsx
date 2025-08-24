'use client';
import { RoomModel } from "@/components/3d_assets/room";
import { ModeToggle } from "@/components/mode-toggle";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen">
        <header className="w-full h-16 fixed top-0 ">
          <nav className="flex items-center justify-between w-full px-4 py-2">
            <div className="flex items-center">
              <Image
                src="/furnivision.png"
                alt="Logo"
                width={30}
                height={30}
                className="mr-2"
              />
            </div>
            <ModeToggle />
          </nav>
        </header>

        <div className="text-center">
          {/* <Image
            src="/sofa.png"
            alt="Logo"
            width={550}
            height={550}
            className="mx-auto mb-4"
          /> */}
          <Canvas
        camera={{ position: [5, 5, -15], fov: 50 }}
        shadows
        className="w-full h-[400px] md:h-[600px] lg:h-[800px]"
      >
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />

        {/* 3D Model */}
        <RoomModel scale={5} position={[0, 0, 0]} />

        {/* Controls to rotate/zoom */}
        <OrbitControls />
      </Canvas>
          <h1 className="text-3xl font-bold mb-2">Welcome to Design Studio</h1>
          <p className="text-gray-600">Your creative space for designing interiors.</p>
        </div>
        <div className="flex items-center justify-center mt-8">
        <a
          href="/index"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Start Designing
        </a>
      </div>
      <footer className="fixed bottom-0 text-center mt-8 text-gray-500">
        &copy; {new Date().getFullYear()} Furniture Design Studio
      </footer>
      </div>
      
    </>
  );
}
