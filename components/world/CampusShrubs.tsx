"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";
import { campus, campusPaths, CAMPUS_BOUNDS, canWalk } from "@/lib/campus";

// Low bushes fill the empty lawns so the campus reads as landscaped, not unfinished.
// Placement is deterministic: same layout on every load, never on paths or near a stop.
const STEP = 3.1;
const SHRUB_COLORS = ["#4b7457", "#5b815d", "#6f8f5c", "#b49a5f"];

function hash(x: number, z: number) {
  const v = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function clearOfPaths(x: number, z: number) {
  return campusPaths.every(({ from, to, width }) => {
    const pad = width / 2 + 0.9;
    const minX = Math.min(from[0], to[0]) - pad, maxX = Math.max(from[0], to[0]) + pad;
    const minZ = Math.min(from[1], to[1]) - pad, maxZ = Math.max(from[1], to[1]) + pad;
    return x < minX || x > maxX || z < minZ || z > maxZ;
  });
}

function clearOfStops(x: number, z: number) {
  return campus.every((stop) => {
    const [w = 2, d = 2] = stop.footprint ?? [];
    const reach = Math.max(w, d) / 2 + 2.6;
    return Math.hypot(x - stop.position[0], z - stop.position[1]) > reach;
  });
}

function placeShrubs() {
  const spots: { x: number; z: number; s: number; c: number }[] = [];
  for (let gx = -CAMPUS_BOUNDS.x + 1.5; gx < CAMPUS_BOUNDS.x - 1.5; gx += STEP) {
    for (let gz = -CAMPUS_BOUNDS.z + 1.5; gz < CAMPUS_BOUNDS.z - 1.5; gz += STEP) {
      const r = hash(gx, gz);
      if (r < 0.45) continue;
      const x = gx + (hash(gz, gx) - 0.5) * 1.6;
      const z = gz + (hash(gx + 3, gz - 7) - 0.5) * 1.6;
      if (!canWalk(x, z) || !clearOfPaths(x, z) || !clearOfStops(x, z)) continue;
      spots.push({ x, z, s: 0.38 + r * 0.32, c: Math.floor(hash(x, z) * SHRUB_COLORS.length) });
    }
  }
  return spots;
}

export default function CampusShrubs() {
  const mesh = useRef<InstancedMesh>(null);
  const spots = useMemo(() => placeShrubs(), []);
  useLayoutEffect(() => {
    const target = mesh.current;
    if (!target) return;
    const dummy = new Object3D();
    const color = new Color();
    spots.forEach(({ x, z, s, c }, i) => {
      dummy.position.set(x, s * 0.7, z);
      dummy.rotation.set(0, hash(z, x) * Math.PI, 0);
      dummy.scale.set(s * 1.25, s, s * 1.25);
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);
      target.setColorAt(i, color.set(SHRUB_COLORS[c]));
    });
    target.instanceMatrix.needsUpdate = true;
    if (target.instanceColor) target.instanceColor.needsUpdate = true;
  }, [spots]);
  if (!spots.length) return null;
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, spots.length]} castShadow receiveShadow>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial flatShading roughness={0.95} />
    </instancedMesh>
  );
}
