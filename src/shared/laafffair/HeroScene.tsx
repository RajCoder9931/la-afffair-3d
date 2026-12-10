import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * The hero's 3D layer: warm embers of light drifting through the room in depth,
 * with the camera easing toward the pointer like a slow dolly. Deliberately light —
 * one draw call of points, capped pixel ratio, and fewer particles on small screens.
 */
export default function HeroScene({ reduced = false }: { reduced?: boolean }) {
  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 160 : 420
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      frameloop={reduced ? 'demand' : 'always'}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Embers count={count} reduced={reduced} />
      <CameraRig reduced={reduced} />
    </Canvas>
  )
}

function Embers({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points | null>(null)

  const { positions, speeds, points } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
      speeds[i] = 0.06 + Math.random() * 0.18
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({
      map: makeSprite(),
      size: 0.09,
      sizeAttenuation: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color('#C5A46D'),
      opacity: 0.85,
    })
    const points = new THREE.Points(geometry, material)
    ref.current = points
    return { positions, speeds, points }
  }, [count])

  useFrame((state, delta) => {
    if (reduced || !ref.current) return
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    const t = state.clock.elapsedTime
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * delta
      arr[i * 3] += Math.sin(t * 0.3 + i) * 0.0015
      if (arr[i * 3 + 1] > 4.5) arr[i * 3 + 1] = -4.5
    }
    attr.needsUpdate = true
  })

  void positions
  return <primitive object={points} />
}

function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, pointer } = useThree()
  useFrame(() => {
    if (reduced) return
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.03
    camera.position.y += (pointer.y * 0.35 - camera.position.y) * 0.03
    camera.lookAt(0, 0, 0)
  })
  return null
}

function makeSprite() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,240,210,1)')
  grad.addColorStop(0.35, 'rgba(197,164,109,0.6)')
  grad.addColorStop(1, 'rgba(197,164,109,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}
