import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Objects
const group = new THREE.Group()

// Box
const boxGeometry = new THREE.BoxGeometry(1, 1, 1)
const boxMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true })
const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial)
boxMesh.position.x = -2
group.add(boxMesh)

// Sphere
const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32)
const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true })
const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial)
group.add(sphereMesh)

// Cone
const coneGeometry = new THREE.ConeGeometry(0.5, 1, 32)
const coneMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff, wireframe: true })
const coneMesh = new THREE.Mesh(coneGeometry, coneMaterial)
coneMesh.position.x = 2
group.add(coneMesh)

// Custom geometry
const customGeometry = new THREE.BufferGeometry()
const vertices = new Float32Array([
    0, 0, 0,
    0, 1, 0,
    1, 0, 0,
    
    0, 1, 0,
    1, 1, 0,
    1, 0, 0
])
customGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
const customMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00, wireframe: true })
const customMesh = new THREE.Mesh(customGeometry, customMaterial)
customMesh.position.y = -2
group.add(customMesh)

scene.add(group)

// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 5
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Animate
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Rotate geometries
    group.rotation.y = elapsedTime * 0.5
    group.children.forEach(mesh => {
        mesh.rotation.x = elapsedTime * 0.5
    })

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()