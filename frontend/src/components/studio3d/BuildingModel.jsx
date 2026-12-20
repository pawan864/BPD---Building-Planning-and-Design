import React, { useRef } from 'react';
import * as THREE from 'three';

export const BuildingModel = ({
  selectedFloor = 'all',
  showStructure = true,
  showFacade = true,
  showRoof = true,
}) => {
  const numFloors = 4;
  const floorHeight = 2.4;
  const buildingWidth = 8;
  const buildingDepth = 6;

  // Grid coordinates for columns
  const columnPositions = [
    [-3.6, -2.6],
    [0, -2.6],
    [3.6, -2.6],
    [-3.6, 0],
    [3.6, 0],
    [-3.6, 2.6],
    [0, 2.6],
    [3.6, 2.6],
  ];

  return (
    <group position={[0, 0, 0]}>
      {/* Foundation Base Ground Mat */}
      <mesh position={[0, -0.3, 0]} receiveShadow>
        <boxGeometry args={[16, 0.4, 14]} />
        <meshStandardMaterial color="#1E293B" roughness={0.8} />
      </mesh>

      {/* Ground Landscaping Pavement */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[11, 0.1, 9]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>

      {/* Building Floors Loop */}
      {Array.from({ length: numFloors }).map((_, fIdx) => {
        const floorNumber = fIdx;
        const floorY = fIdx * floorHeight;

        // Check if floor is visible according to selectedFloor filter
        if (selectedFloor !== 'all' && selectedFloor !== String(floorNumber)) {
          return null;
        }

        return (
          <group key={`floor-${fIdx}`} position={[0, floorY, 0]}>
            {/* 1. Reinforced Concrete Floor Slab */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[buildingWidth, 0.25, buildingDepth]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.4} metalness={0.1} />
            </mesh>

            {/* Cantilevered Balcony Accent on 2nd & 3rd Floors */}
            {(fIdx === 1 || fIdx === 2) && (
              <mesh position={[buildingWidth / 2 + 0.6, 0, 0]} castShadow>
                <boxGeometry args={[1.2, 0.2, 3]} />
                <meshStandardMaterial color="#CBD5E1" roughness={0.3} />
              </mesh>
            )}

            {/* 2. Structural Columns */}
            {showStructure &&
              columnPositions.map(([cx, cz], cIdx) => (
                <mesh
                  key={`col-${fIdx}-${cIdx}`}
                  position={[cx, floorHeight / 2, cz]}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[0.35, floorHeight, 0.35]} />
                  <meshStandardMaterial color="#475569" roughness={0.7} metalness={0.2} />
                </mesh>
              ))}

            {/* 3. Central Concrete Core (Elevator / Stairwell Spine) */}
            {showStructure && (
              <mesh position={[0, floorHeight / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.2, floorHeight, 2.2]} />
                <meshStandardMaterial color="#64748B" roughness={0.8} />
              </mesh>
            )}

            {/* 4. Architectural Double-Glazed Glass Facade & Mullions */}
            {showFacade && (
              <group position={[0, floorHeight / 2, 0]}>
                {/* North & South Glass Curtains */}
                <mesh position={[0, 0, buildingDepth / 2 - 0.05]}>
                  <boxGeometry args={[buildingWidth - 0.2, floorHeight - 0.25, 0.08]} />
                  <meshPhysicalMaterial
                    color="#60A5FA"
                    transparent
                    opacity={0.42}
                    roughness={0.1}
                    metalness={0.3}
                    transmission={0.7}
                    ior={1.5}
                  />
                </mesh>
                <mesh position={[0, 0, -buildingDepth / 2 + 0.05]}>
                  <boxGeometry args={[buildingWidth - 0.2, floorHeight - 0.25, 0.08]} />
                  <meshPhysicalMaterial
                    color="#60A5FA"
                    transparent
                    opacity={0.42}
                    roughness={0.1}
                    metalness={0.3}
                    transmission={0.7}
                    ior={1.5}
                  />
                </mesh>

                {/* East & West Glass Curtains */}
                <mesh position={[buildingWidth / 2 - 0.05, 0, 0]}>
                  <boxGeometry args={[0.08, floorHeight - 0.25, buildingDepth - 0.2]} />
                  <meshPhysicalMaterial
                    color="#93C5FD"
                    transparent
                    opacity={0.4}
                    roughness={0.1}
                    metalness={0.3}
                  />
                </mesh>
                <mesh position={[-buildingWidth / 2 + 0.05, 0, 0]}>
                  <boxGeometry args={[0.08, floorHeight - 0.25, buildingDepth - 0.2]} />
                  <meshPhysicalMaterial
                    color="#93C5FD"
                    transparent
                    opacity={0.4}
                    roughness={0.1}
                    metalness={0.3}
                  />
                </mesh>

                {/* Modern Architectural Spandrel Bands */}
                <mesh position={[0, floorHeight / 2 - 0.2, buildingDepth / 2]}>
                  <boxGeometry args={[buildingWidth, 0.35, 0.15]} />
                  <meshStandardMaterial color="#102A56" metalness={0.5} roughness={0.3} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}

      {/* 5. Roof Terrace & Parapet Architecture */}
      {showRoof && (selectedFloor === 'all' || selectedFloor === 'roof') && (
        <group position={[0, numFloors * floorHeight, 0]}>
          {/* Main Roof Slab */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[buildingWidth, 0.3, buildingDepth]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
          </mesh>

          {/* Roof Parapet Walls */}
          <mesh position={[0, 0.4, buildingDepth / 2 - 0.1]}>
            <boxGeometry args={[buildingWidth, 0.8, 0.2]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>
          <mesh position={[0, 0.4, -buildingDepth / 2 + 0.1]}>
            <boxGeometry args={[buildingWidth, 0.8, 0.2]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>
          <mesh position={[buildingWidth / 2 - 0.1, 0.4, 0]}>
            <boxGeometry args={[0.2, 0.8, buildingDepth]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>
          <mesh position={[-buildingWidth / 2 + 0.1, 0.4, 0]}>
            <boxGeometry args={[0.2, 0.8, buildingDepth]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>

          {/* Elevator Headhouse / Machine Room */}
          <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.4, 2.4, 2.4]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>

          {/* Sustainable Solar PV Panel Canopy on Roof */}
          <group position={[2.2, 1.4, 0]} rotation={[0.15, 0, -0.1]}>
            <mesh castShadow>
              <boxGeometry args={[2.5, 0.08, 3.5]} />
              <meshStandardMaterial color="#1E3A8A" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* PV Support Struts */}
            <mesh position={[-1, -0.6, -1]}>
              <cylinderGeometry args={[0.04, 0.04, 1.2]} />
              <meshStandardMaterial color="#64748B" />
            </mesh>
            <mesh position={[1, -0.6, 1]}>
              <cylinderGeometry args={[0.04, 0.04, 1.2]} />
              <meshStandardMaterial color="#64748B" />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
};

export default BuildingModel;
