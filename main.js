// ==========================================
// 1. Lenis Smooth Scrolling Setup
// ==========================================
const lenis = new Lenis({
    duration: 1.2, // Heavy, Apple-level smooth scroll
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

// Sync ScrollTrigger with Lenis
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// ==========================================
// 2. Custom Cursor Logic
// ==========================================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const magnetics = document.querySelectorAll('.magnetic');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

// Track mouse
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Animate cursors
function animateCursor() {
    // Dot follows precisely
    cursorX += (mouseX - cursorX) * 0.5;
    cursorY += (mouseY - cursorY) * 0.5;
    
    // Ring trailing effect
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    cursorFollower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Magnetic hover effects
magnetics.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorFollower.classList.add('active');
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) scale(0)`; // hide dot
    });
    
    el.addEventListener('mouseleave', () => {
        cursorFollower.classList.remove('active');
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) scale(1)`; // show dot
        // Reset element transform
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "power4.out" });
    });
    
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        // Calculate distance from center of element
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Move element slightly towards cursor
        gsap.to(el, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.5,
            ease: "power2.out"
        });
    });
});


// ==========================================
// 3. GSAP Scroll Animations
// ==========================================
const reveals = document.querySelectorAll('.gsap-reveal');

reveals.forEach((element) => {
    gsap.fromTo(element, 
        {
            y: 100,
            opacity: 0,
        },
        {
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power4.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%", // Triggers when the top of element hits 85% of viewport height
                toggleActions: "play none none none"
            }
        }
    );
});


// ==========================================
// 4. Three.js Background (Premium Anti-Gravity)
// ==========================================
const canvas = document.querySelector('#webgl');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0a0a0a, 0.002); // Blend into background

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 10;
scene.add(camera);

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Elements Group
const objectsGroup = new THREE.Group();
scene.add(objectsGroup);

const objectMaterial = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    wireframe: true,
    transparent: true,
    opacity: 0.15
});

// A. Abstract Wireframe Spheres
const sphereGeometry = new THREE.IcosahedronGeometry(1.5, 1);
for(let i = 0; i < 5; i++) {
    const sphere = new THREE.Mesh(sphereGeometry, objectMaterial);
    sphere.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10
    );
    sphere.rotationX = Math.random() * Math.PI;
    sphere.rotationY = Math.random() * Math.PI;
    // adding custom properties for animation
    sphere.userData = {
        floatSpeed: Math.random() * 0.002 + 0.001,
        rotSpeed: Math.random() * 0.005 - 0.0025,
        baseX: sphere.position.x,
        baseY: sphere.position.y
    };
    objectsGroup.add(sphere);
}

// B. Minimal Geometric Shapes (Tetrahedrons / Pyramids)
const tetraGeometry = new THREE.TetrahedronGeometry(1.2, 0);
for(let i = 0; i < 5; i++) {
    const tetra = new THREE.Mesh(tetraGeometry, objectMaterial);
    tetra.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10 - 2
    );
    tetra.userData = {
        floatSpeed: Math.random() * 0.002 + 0.001,
        rotSpeed: Math.random() * 0.005 - 0.0025,
        baseX: tetra.position.x,
        baseY: tetra.position.y
    };
    objectsGroup.add(tetra);
}

// C. Soft Glowing Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 200;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 35; // Spread out
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Create a softly glowing particle material
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0xffffffff,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Mouse interaction for Three.js
let normalizedMouse = { x: 0, y: 0 };
window.addEventListener('mousemove', (event) => {
    normalizedMouse.x = (event.clientX / sizes.width) - 0.5;
    normalizedMouse.y = -(event.clientY / sizes.height) + 0.5;
});

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Animation Loop
const clock = new THREE.Clock();
let previousTime = 0;

function tick() {
    const elapsedTime = clock.getElapsedTime();
    const deltaTime = elapsedTime - previousTime;
    previousTime = elapsedTime;

    // Animate Shapes (Zero Gravity Floating)
    objectsGroup.children.forEach(mesh => {
        mesh.rotation.x += mesh.userData.rotSpeed;
        mesh.rotation.y += mesh.userData.rotSpeed;
        
        // Sine wave floating effect
        mesh.position.y = mesh.userData.baseY + Math.sin(elapsedTime * mesh.userData.floatSpeed * 300) * 0.5;
        
        // Mouse Repulsion Effect
        const distX = normalizedMouse.x * 5 - mesh.position.x;
        const distY = normalizedMouse.y * 5 - mesh.position.y;
        
        // Subtly move away from mouse
        mesh.position.x -= distX * 0.001;
        mesh.position.y -= distY * 0.001;
    });

    // Subtly rotate particle field
    particlesMesh.rotation.y = elapsedTime * 0.02;
    particlesMesh.rotation.x = elapsedTime * 0.01;

    // Parallax effect on entire group based on mouse
    objectsGroup.position.x += ((normalizedMouse.x * 2) - objectsGroup.position.x) * 0.05;
    objectsGroup.position.y += ((normalizedMouse.y * 2) - objectsGroup.position.y) * 0.05;

    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
}

tick();
