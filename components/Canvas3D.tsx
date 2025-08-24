import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Plane } from '@react-three/drei';
import { useDesignStore } from '@/stores/useDesignStore';
import * as THREE from 'three';

// Furniture component for 3D rendering
const FurnitureItem = ({ furniture }: { furniture: any }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { selectedFurniture } = useDesignStore();
  
  const isSelected = selectedFurniture.includes(furniture.id);

  useFrame(() => {
    if (meshRef.current && isSelected) {
      meshRef.current.material = new THREE.MeshStandardMaterial({ 
        color: '#f59e0b',
        transparent: true,
        opacity: 0.8
      });
    } else if (meshRef.current) {
      meshRef.current.material = new THREE.MeshStandardMaterial({ 
        color: furniture.color 
      });
    }
  });

  return (
    <Box
      ref={meshRef}
      position={[furniture.position.x, furniture.height / 2, furniture.position.y]}
      args={[furniture.width, furniture.height, furniture.length]}
      onClick={() => {
        useDesignStore.getState().selectFurniture([furniture.id]);
      }}
    >
      <meshStandardMaterial color={isSelected ? '#f59e0b' : furniture.color} />
    </Box>
  );
};

// Room component
const Room = () => {
  const { currentDesign } = useDesignStore();
  
  if (!currentDesign) return null;

  const { room } = currentDesign;

  return (
    <group>
      {/* Floor */}
      <Plane
        position={[room.width / 2, 0, room.length / 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        args={[room.width, room.length]}
      >
        <meshStandardMaterial color="#f1f5f9" />
      </Plane>

      {/* Walls */}
      {/* Back wall */}
      <Plane
        position={[room.width / 2, room.height / 2, 0]}
        args={[room.width, room.height]}
      >
        <meshStandardMaterial color={room.colorScheme} side={THREE.DoubleSide} />
      </Plane>
      
      {/* Front wall */}
      <Plane
        position={[room.width / 2, room.height / 2, room.length]}
        rotation={[0, Math.PI, 0]}
        args={[room.width, room.height]}
      >
        <meshStandardMaterial color={room.colorScheme} side={THREE.DoubleSide} />
      </Plane>
      
      {/* Left wall */}
      <Plane
        position={[0, room.height / 2, room.length / 2]}
        rotation={[0, Math.PI / 2, 0]}
        args={[room.length, room.height]}
      >
        <meshStandardMaterial color={room.colorScheme} side={THREE.DoubleSide} />
      </Plane>
      
      {/* Right wall */}
      <Plane
        position={[room.width, room.height / 2, room.length / 2]}
        rotation={[0, -Math.PI / 2, 0]}
        args={[room.length, room.height]}
      >
        <meshStandardMaterial color={room.colorScheme} side={THREE.DoubleSide} />
      </Plane>

      {/* Furniture */}
      {currentDesign.furniture.map((furniture) => (
        <FurnitureItem key={furniture.id} furniture={furniture} />
      ))}
    </group>
  );
};

// Lighting setup
const Lighting = () => {
  const { isShading } = useDesignStore();
  
  return (
    <>
      <ambientLight intensity={isShading ? 0.3 : 0.6} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={isShading ? 1 : 0.5}
        castShadow={isShading}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[2, 2, 2]} intensity={isShading ? 0.5 : 0.3} />
    </>
  );
};

export const Canvas3D = () => {
  const { currentDesign } = useDesignStore();

  if (!currentDesign) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-muted-foreground">No design to display</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ 
          position: [currentDesign.room.width + 2, 3, currentDesign.room.length + 2], 
          fov: 50 
        }}
        shadows
      >
        <Lighting />
        <Room />
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={2}
          maxDistance={20}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.2}
        />
        <gridHelper 
          args={[Math.max(currentDesign.room.width, currentDesign.room.length) * 2, 20]}
          position={[currentDesign.room.width / 2, 0, currentDesign.room.length / 2]}
        />
      </Canvas>
    </div>
  );
};