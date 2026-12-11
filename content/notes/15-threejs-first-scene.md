---
title: "Three.js: your first 3D scene"
slug: "threejs-first-scene"
tech: "Frontend"
level: "Intermediate"
date: "2026-12-11"
tags: ["3d", "webgl", "three.js", "games"]
summary: "Scene, camera, renderer and an animation loop, plus the performance habits I learned building a 3D runner game."
---

## What it is

Three.js draws 3D graphics in the browser with WebGL. I used it for Dusk Dash, a 3D endless runner.

## Setup

```bash
npm create vite@latest my-3d -- --template vanilla
cd my-3d
npm install three
```

## A spinning cube

```js src/main.js
import * as THREE from 'three'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100)
camera.position.set(0, 1.5, 4)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.setSize(innerWidth, innerHeight)
document.body.appendChild(renderer.domElement)

scene.add(new THREE.AmbientLight(0xffffff, 0.4))
const sun = new THREE.DirectionalLight(0xffffff, 1.5)
sun.position.set(3, 5, 2)
scene.add(sun)

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0xc8f65d })
)
scene.add(cube)

const clock = new THREE.Clock()
renderer.setAnimationLoop(() => {
  const dt = clock.getDelta()          // seconds since last frame
  cube.rotation.y += dt
  renderer.render(scene, camera)
})

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth, innerHeight)
})
```

## Performance habits

- Cap the pixel ratio at 2; phones with 3x screens get slow otherwise.
- Reuse geometries and materials instead of creating new ones every frame.
- Move objects using the time since the last frame (`dt`), so speed is the same at 30 and 120 FPS.
- Remove objects you no longer need and call `.dispose()` on their geometry and material.

## Common errors

| Problem | Fix |
|---|---|
| Black screen | `MeshStandardMaterial` needs a light, or the camera is inside the object |
| Stretched image after resize | Update `camera.aspect` and call `updateProjectionMatrix()` |
| Gets slower over time | Objects are created but never removed or disposed |

## Questions & answers

### How does an endless runner work?
The player barely moves forward. The world moves toward the camera, and road pieces that pass behind the camera are moved back to the front and reused.

### Do I need a game engine?
Not for a small game. Three.js plus a little code for input and collisions was enough for Dusk Dash.
