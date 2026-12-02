// Original voxel scene: a small robot "agent" at a desk next to a server rack.
// Built from code (no external model), so it can be reused freely.
import { useEffect, useRef, useCallback, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { VoxelContainer } from './voxel-agent-loader'

const easeOutCirc = x => Math.sqrt(1 - Math.pow(x - 1, 4))

function buildScene(scene) {
  const geo = new THREE.BoxGeometry(1, 1, 1)
  const mats = {}
  const mat = c => (mats[c] ||= new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }))
  const glow = c => (mats['g' + c] ||= new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9 }))
  const blinkers = []
  const put = (x, y, z, m) => {
    const v = new THREE.Mesh(geo, m)
    v.position.set(x, y, z)
    scene.add(v)
    return v
  }
  const fill = (x0, x1, y0, y1, z0, z1, c, f = mat) => {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++) put(x, y, z, f(c))
  }
  // floor tile
  for (let x = -6; x <= 6; x++)
    for (let z = -5; z <= 5; z++)
      put(x, -1, z, mat((x + z) % 2 === 0 ? 0x88ccca : 0x7bbdbb))
  // desk
  fill(-5, 1, 3, 3, -2, 2, 0xc8a27a)
  fill(-5, -5, 0, 2, -2, -2, 0x9c7a58); fill(1, 1, 0, 2, -2, -2, 0x9c7a58)
  fill(-5, -5, 0, 2, 2, 2, 0x9c7a58); fill(1, 1, 0, 2, 2, 2, 0x9c7a58)
  // laptop
  fill(-3, -1, 4, 4, -1, 0, 0x3a3f4b)
  fill(-3, -1, 5, 6, -1, -1, 0x3a3f4b)
  fill(-3, -1, 5, 6, -0.0, -0.0, 0x000000)
  put(-2, 5.5, 0.55, glow(0xff63c3)).scale.set(2.4, 1.4, 0.1)
  // server rack
  fill(3, 5, 0, 7, -3, -1, 0x2b2f3a)
  for (let y = 1; y <= 6; y++) {
    const led = put(3 + (y % 2), y, 0, glow(y % 3 === 0 ? 0xff63c3 : 0x5ee6a8))
    led.scale.set(0.4, 0.4, 0.2)
    blinkers.push(led)
  }
  // robot agent: legs, body, arms, head, eyes, antenna
  fill(-3, -3, 0, 1, 4, 4, 0xe9e4da); fill(-1, -1, 0, 1, 4, 4, 0xe9e4da)
  fill(-3, -1, 2, 4, 3, 5, 0xf5f1ea)
  put(-2, 3, 2.45, glow(0x88ccca)).scale.set(1, 1, 0.1)
  fill(-4, -4, 3, 3, 3, 4, 0xe9e4da); fill(0, 0, 3, 3, 3, 4, 0xe9e4da)
  fill(-3.5, -0.5, 5, 7, 2.5, 5.5, 0xf5f1ea)
  const eyes = [put(-3, 6.5, 1.95, glow(0x3d7aed)), put(-1, 6.5, 1.95, glow(0x3d7aed))]
  eyes.forEach(e => e.scale.set(0.7, 0.7, 0.2))
  put(-2, 8, 4, mat(0x9aa0aa)).scale.set(0.3, 1, 0.3)
  const tip = put(-2, 8.8, 4, glow(0xff63c3))
  tip.scale.set(0.6, 0.6, 0.6)
  blinkers.push(tip)
  return { blinkers, eyes }
}

const VoxelAgent = () => {
  const refContainer = useRef()
  const refRenderer = useRef()
  const [noWebGL, setNoWebGL] = useState(false)

  const handleWindowResize = useCallback(() => {
    const { current: renderer } = refRenderer
    const { current: container } = refContainer
    if (container && renderer) renderer.setSize(container.clientWidth, container.clientHeight)
  }, [])

  useEffect(() => {
    const container = refContainer.current
    if (!container) return
    const scW = container.clientWidth
    const scH = container.clientHeight
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch (e) {
      // WebGL unavailable (hardware acceleration off, old GPU): show a still image instead
      setNoWebGL(true)
      return
    }
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(scW, scH)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)
    refRenderer.current = renderer

    const scene = new THREE.Scene()
    const target = new THREE.Vector3(-0.5, 3.4, 0)
    const initial = new THREE.Vector3(20 * Math.sin(0.2 * Math.PI), 12, 20 * Math.cos(0.2 * Math.PI))
    const scale = scH * 0.006 + 9.5
    const camera = new THREE.OrthographicCamera(-scale, scale, scale, -scale, 0.01, 50000)
    camera.position.copy(initial)
    camera.lookAt(target)

    scene.add(new THREE.AmbientLight(0xffffff, 1.6))
    const sun = new THREE.DirectionalLight(0xffffff, 1.6)
    sun.position.set(6, 14, 8)
    scene.add(sun)

    const { blinkers, eyes } = buildScene(scene)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.2
    controls.enableZoom = false
    controls.target = target

    let req = null
    let frame = 0
    const animate = () => {
      req = requestAnimationFrame(animate)
      frame++
      if (frame <= 100) {
        const rot = -easeOutCirc(frame / 120) * Math.PI * 20
        camera.position.y = 12
        camera.position.x = initial.x * Math.cos(rot) + initial.z * Math.sin(rot)
        camera.position.z = initial.z * Math.cos(rot) - initial.x * Math.sin(rot)
        camera.lookAt(target)
      } else {
        controls.update()
      }
      blinkers.forEach((b, i) => (b.visible = Math.floor(frame / 20 + i) % 4 !== 0))
      const blink = frame % 180 < 6
      eyes.forEach(e => (e.scale.y = blink ? 0.1 : 0.7))
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(req)
      renderer.domElement.remove()
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    window.addEventListener('resize', handleWindowResize, false)
    return () => window.removeEventListener('resize', handleWindowResize, false)
  }, [handleWindowResize])

  return (
    <VoxelContainer ref={refContainer}>
      {noWebGL && (
        <img src={`${process.env.BASE_PATH || ''}/images/agent-scene.png`} alt="Voxel robot at a desk next to a server rack"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} />
      )}
    </VoxelContainer>
  )
}

export default VoxelAgent
