import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

import gsap from 'gsap';

let camera, scene, renderer;
let model;
let propeller1, propeller2, propeller3, propeller4, plane, cylinder;
let PROPELLER_SPEED = 4000;
let DRONE_SPEED = 10000;
let color1, color2, color3, color4;
let containerEl, hoverEl, onMouseOver, onMouseOut, onWindowResize;

export const Object = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    color1 = document.getElementById('color-1');
    color2 = document.getElementById('color-2');
    color3 = document.getElementById('color-3');
    color4 = document.getElementById('color-4');
    loadCamera();
    setLight();
    loadModel();
    containerEl = containerRef.current;
    renderScene(containerEl);
    setupHover();

    return () => {
      teardown();
    };
  }, []);

  return <div ref={containerRef}></div>;
};

function loadCamera() {
  camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.01,
    10
  );
  camera.position.z = 4;
  camera.position.x = 0;
  camera.position.y = 0;
  camera.rotation.z = 0;

  scene = new THREE.Scene();
}

function setLight() {
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  scene.add(directionalLight);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);
}

function loadModel() {
  const loader = new GLTFLoader();

  loader.load('/models/drone.glb', (gltf) => {
    model = gltf.scene;
    model.scale.set(0.5, 0.5, 0.5);

    propeller1 = model.getObjectByName('Circle');
    propeller2 = model.getObjectByName('Circle001');
    propeller3 = model.getObjectByName('Circle003');
    propeller4 = model.getObjectByName('Circle004');
    cylinder = model.getObjectByName('Cylinder006');
    plane = model.getObjectByName('Plane');

    color1 &&
      color1.addEventListener('click', () => {
        setColor(255, 1, 255);
      });

    color2 &&
      color2.addEventListener('click', () => {
        setColor(255, 255, 1);
      });

    color3 &&
      color3.addEventListener('click', () => {
        setColor(1, 255, 1);
      });

    color4 &&
      color4.addEventListener('click', () => {
        setColor(1, 1, 255);
      });

    function setColor(r, g, b) {
      plane.material.color = { r, g, b };
      cylinder.material.color = { r, g, b };
    }

    modelAnimation();

    scene.add(model);
  });
}

function renderScene(container) {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setAnimationLoop(animation);
  renderer.setClearColor(0x000000, 0);
  if (container) {
    container.appendChild(renderer.domElement);
  }
  onWindowResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', onWindowResize);
}

function animation(time) {
  if (model !== undefined) {
    model.rotation.y = time / DRONE_SPEED;
  }

  if (
    propeller1 !== undefined ||
    propeller2 !== undefined ||
    propeller3 !== undefined ||
    propeller4 !== undefined
  ) {
    rotationOfPropeller(time);
  }

  renderer.render(scene, camera);
}

function rotationOfPropeller(time) {
  propeller1.rotation.y = time / -PROPELLER_SPEED;
  propeller2.rotation.y = time / PROPELLER_SPEED;
  propeller3.rotation.y = time / -PROPELLER_SPEED;
  propeller4.rotation.y = time / PROPELLER_SPEED;
}

function modelAnimation() {
  gsap.to(camera.position, {
    z: 2.8,
    x: 0,
    y: 0,
    duration: 1,
    ease: 'back.out(1.7)',
  });

  gsap.to(camera.rotation, {
    z: 0,
    duration: 1,
  });

  // Ensure the drone is straight, facing forward
  gsap.to(model.rotation, {
    x: 0,
    y: 0,
    z: 0,
    duration: 1,
    delay: 0,
  });

  gsap.to(model.scale, {
    x: 0.5,
    y: 0.5,
    z: 0.5,
    duration: 1,
    delay: 0,
  });

  gsap.to(model.position, {
    duration: 1,
    delay: 0,
    x: 0,
    y: 0,
  });
}

function setupHover() {
  hoverEl = document.getElementById('divider');
  if (!hoverEl) return;
  onMouseOver = () => {
    PROPELLER_SPEED = 2;
  };
  onMouseOut = () => {
    PROPELLER_SPEED = 10000;
  };
  hoverEl.addEventListener('mouseover', onMouseOver);
  hoverEl.addEventListener('mouseout', onMouseOut);
}

function teardown() {
  if (hoverEl) {
    if (onMouseOver) hoverEl.removeEventListener('mouseover', onMouseOver);
    if (onMouseOut) hoverEl.removeEventListener('mouseout', onMouseOut);
  }
  if (onWindowResize) {
    window.removeEventListener('resize', onWindowResize);
  }
  if (renderer) {
    renderer.setAnimationLoop(null);
    if (containerEl && renderer.domElement && containerEl.contains(renderer.domElement)) {
      containerEl.removeChild(renderer.domElement);
    }
    renderer.dispose();
  }
}


