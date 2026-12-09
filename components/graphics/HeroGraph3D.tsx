'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { graphEdges, graphItems } from '@/lib/graph';
import { tintVar } from '@/lib/tint';

const cssColor = (name: string) =>
  new THREE.Color(
    getComputedStyle(document.documentElement).getPropertyValue(name).trim(),
  );

/** Places the non-centre nodes on an ellipse around the centre, with a little depth. */
function basePositions() {
  const n = graphItems.length - 1;
  return graphItems.map((item, i) => {
    if (item.isCenter) return new THREE.Vector3();
    const angle = Math.PI / 2 + ((i - 1) / n) * Math.PI * 2;
    return new THREE.Vector3(
      Math.cos(angle) * 4.5,
      Math.sin(angle) * 2.3,
      Math.sin(i * 1.9) * 0.9,
    );
  });
}

function Scene({ onOpen }: { onOpen: (slug: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const hoverRef = useRef<string | null>(null);
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const lines = useRef<THREE.LineSegments>(null);

  const base = useMemo(() => basePositions(), []);
  const colours = useMemo(() => {
    const brand = cssColor('--color-brand-from');
    const muted = cssColor('--color-line');
    const ink = cssColor('--color-ink');
    return {
      brand,
      muted,
      edge: ink.clone().lerp(muted, 0.75),
      nodes: graphItems.map((item) =>
        item.isCenter
          ? brand
          : item.tint
            ? cssColor(tintVar[item.tint])
            : cssColor('--color-muted'),
      ),
    };
  }, []);

  const edgeIndex = useMemo(
    () =>
      graphEdges.map(([a, b]) => [
        graphItems.findIndex((i) => i.id === a),
        graphItems.findIndex((i) => i.id === b),
      ]),
    [],
  );
  const buffers = useMemo(
    () => ({
      position: new Float32Array(edgeIndex.length * 6),
      color: new Float32Array(edgeIndex.length * 6),
    }),
    [edgeIndex],
  );

  const [cursor, setCursor] = useState('');
  useEffect(() => {
    document.body.style.cursor = cursor;
    return () => {
      document.body.style.cursor = '';
    };
  }, [cursor]);

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    const g = group.current;
    if (g) {
      g.rotation.y += (pointer.x * 0.35 - g.rotation.y) * 0.04;
      g.rotation.x += (-pointer.y * 0.18 - g.rotation.x) * 0.04;
    }

    const current = hoverRef.current;
    graphItems.forEach((item, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      const phase = i * 1.7;
      const amp = item.isCenter ? 0.06 : 0.22;
      mesh.position.set(
        base[i].x + Math.sin(t * 0.5 + phase) * amp,
        base[i].y + Math.cos(t * 0.6 + phase * 1.3) * amp,
        base[i].z + Math.sin(t * 0.4 + phase * 0.7) * amp,
      );
      const target = current === item.id ? 1.35 : 1;
      mesh.scale.setScalar(mesh.scale.x + (target - mesh.scale.x) * 0.15);
    });

    const geometry = lines.current?.geometry;
    if (!geometry) return;
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const col = geometry.attributes.color as THREE.BufferAttribute;
    edgeIndex.forEach(([a, b], e) => {
      const ma = meshes.current[a];
      const mb = meshes.current[b];
      if (!ma || !mb) return;
      pos.setXYZ(e * 2, ma.position.x, ma.position.y, ma.position.z);
      pos.setXYZ(e * 2 + 1, mb.position.x, mb.position.y, mb.position.z);
      const hot =
        current !== null &&
        (graphItems[a].id === current || graphItems[b].id === current);
      const c = hot ? colours.brand : colours.edge;
      col.setXYZ(e * 2, c.r, c.g, c.b);
      col.setXYZ(e * 2 + 1, c.r, c.g, c.b);
    });
    pos.needsUpdate = true;
    col.needsUpdate = true;
  });

  const hover = (id: string | null, clickable: boolean) => {
    hoverRef.current = id;
    setHovered(id);
    setCursor(id && clickable ? 'pointer' : '');
  };

  return (
    <group ref={group} position={[0, 0.5, 0]}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} />
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[buffers.position, 3]} />
          <bufferAttribute attach="attributes-color" args={[buffers.color, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors />
      </lineSegments>
      {graphItems.map((item, i) => {
        const radius = item.isCenter ? 0.62 : item.tint ? 0.36 : 0.28;
        const active = hovered === item.id;
        return (
          <mesh
            key={item.id}
            ref={(m) => void (meshes.current[i] = m)}
            position={base[i]}
            onPointerOver={(e) => {
              e.stopPropagation();
              hover(item.id, Boolean(item.project));
            }}
            onPointerOut={() => hover(null, false)}
            onClick={(e) => {
              e.stopPropagation();
              if (item.project) onOpen(item.project);
            }}
          >
            <sphereGeometry args={[radius, 32, 32]} />
            <meshStandardMaterial
              color={colours.nodes[i]}
              roughness={0.35}
              metalness={0.05}
            />
            <Html
              center
              position={[0, item.isCenter ? 0 : -(radius + 0.4), 0]}
              style={{ pointerEvents: 'none' }}
              zIndexRange={[10, 0]}
            >
              <span
                className={
                  item.isCenter
                    ? 'text-[17px] font-bold text-white'
                    : `text-ink rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap shadow-sm transition-opacity ${active ? 'ring-brand-from opacity-100 ring-2' : 'opacity-70'}`
                }
              >
                {item.label}
              </span>
            </Html>
          </mesh>
        );
      })}
    </group>
  );
}

export default function HeroGraph3D({
  active,
  onOpen,
  onReady,
}: {
  active: boolean;
  onOpen: (slug: string) => void;
  onReady: () => void;
}) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10.5], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      onCreated={onReady}
    >
      <Scene onOpen={onOpen} />
    </Canvas>
  );
}
