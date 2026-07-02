import { useMemo } from 'react'
import * as THREE from 'three'

/**
 * BentPlane — plane geometry bent along one axis via a parabolic curve.
 *
 * props:
 *  - width, height: size of the plane
 *  - curvature: bow amount (try 0.15–0.6)
 *  - segments: subdivisions (default 32)
 *  - axis: 'x' or 'y' — bend direction across width
 *  - color: material color
 *  - position, rotation: group placement
 */
export default function BentPlane({
  width = 4,
  height = 4,
  curvature = 0.3,
  segments = 32,
  axis = 'x',
  color = '#ffffff',
  roughness = 0.5,
  metalness = 0,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  ...props
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, segments, segments)
    const pos = geo.attributes.position

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const t = axis === 'x' ? x / (width / 2) : y / (height / 2)
      const bend = curvature * (1 - t * t)
      pos.setZ(i, bend)
    }

    geo.computeVertexNormals()
    return geo
  }, [width, height, curvature, segments, axis])

  return (
    <mesh
      geometry={geometry}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
      {...props}
    >
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
