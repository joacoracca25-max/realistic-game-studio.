
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9db4c2);
scene.fog = new THREE.Fog(0x9db4c2, 28, 105);

const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.1, 180);
camera.position.set(0, 1.7, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdceeff, 0x48515a, 2));

const sun = new THREE.DirectionalLight(0xffedcf, 3);
sun.position.set(-12, 22, 10);
sun.castShadow = true;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(220, 220),
  new THREE.MeshStandardMaterial({ color: 0x68796b })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

function building(x, z, w, h, d, color) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.88 })
  );
  mesh.position.set(x, h / 2, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
}

building(-9, -13, 8, 8, 7, 0x777b78);
building(7, -17, 10, 12, 8, 0x8a8176);
building(18, -5, 7, 6, 9, 0x777f83);
building(-19, 2, 9, 10, 8, 0x777f83);
building(1, -32, 13, 14, 10, 0x777b78);

const road = new THREE.Mesh(
  new THREE.PlaneGeometry(13, 100),
  new THREE.MeshStandardMaterial({ color: 0x343a3e })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.025, -20);
scene.add(road);

for (let z = 22; z > -70; z -= 9) {
  const dash = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.035, 4),
    new THREE.MeshStandardMaterial({ color: 0xe5dfc9 })
  );
  dash.position.set(0, 0.06, z);
  scene.add(dash);
}

const keys = new Set();

addEventListener('keydown', e => keys.add(e.key.toLowerCase()));
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

let yaw = 0;
let pitch = 0;

renderer.domElement.addEventListener('click', () => {
  renderer.domElement.requestPointerLock();
});

document.addEventListener('mousemove', e => {
  if (document.pointerLockElement !== renderer.domElement) return;
  yaw -= e.movementX * 0.002;
  pitch -= e.movementY * 0.002;
  pitch = Math.max(-1.25, Math.min(1.25, pitch));
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.04);
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const move = new THREE.Vector3();

  if (keys.has('w') || keys.has('arrowup')) move.add(forward);
  if (keys.has('s') || keys.has('arrowdown')) move.sub(forward);
  if (keys.has('d') || keys.has('arrowright')) move.add(right);
  if (keys.has('a') || keys.has('arrowleft')) move.sub(right);

  if (move.lengthSq()) {
    camera.position.addScaledVector(move.normalize(), 7 * dt);
  }

  camera.position.y = 1.7;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;

  renderer.render(scene, camera);
}

animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
                                   
