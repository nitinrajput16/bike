console.log('Script loaded');
let button=document.querySelector('#countButton');
button.addEventListener('click',()=>{
    let val=localStorage.getItem('count')||0;
    val=parseInt(val)+1;
    localStorage.setItem('count',val);
    button.innerText=`count: ${val}`;
});
let rbutton=document.querySelector('#resetButton');
rbutton.addEventListener('click',(e)=>{
    localStorage.setItem('count',0);
    button.textContent='count';
})
// document.addEventListener("mousemove", (e) => {
//     const sparkCount = 12;

//     for (let i = 0; i < sparkCount; i++) {
//         const spark = document.createElement("div");
//         spark.className = "spark";

//         const angle = Math.random() * Math.PI * 2;
//         const distance = Math.random() * 60 + 100;

//         const x = Math.cos(angle) * distance + "px";
//         const y = Math.sin(angle) * distance + "px";

//         spark.style.setProperty("--x", x);
//         spark.style.setProperty("--y", y);

//         spark.style.left = e.clientX + "px";
//         spark.style.top = e.clientY + "px";

//         document.body.appendChild(spark);

//         spark.addEventListener("animationend", () => {
//             spark.remove();
//         });
//     }
// });
const bg = document.querySelector(".gradient-bg");

const trail = [];
const maxTrail = 35;    // max points in trail
const fadeSpeed = 0.9 ;  // fade per second

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;

document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});
const FPS = 30;
const FRAME_DURATION = 1000 / FPS; // milliseconds per frame

let lastFrameTime = performance.now();

function animate(now) {
    const delta = now - lastFrameTime;

    if (delta >= FRAME_DURATION) {
        lastFrameTime = now;

        // --- All animation logic goes here ---
        const deltaTime = delta / 1000; // seconds

        // Smooth follow
        currentX += (targetX - currentX) * 0.2;
        currentY += (targetY - currentY) * 0.2;

        // Velocity
        const velocityX = targetX - currentX;
        const velocityY = targetY - currentY;

        // Add trail point
        trail.unshift({ x: currentX, y: currentY, alpha: 1, vx: velocityX, vy: velocityY });
        if (trail.length > maxTrail) trail.pop();

        // Fade
        trail.forEach(p => {
            p.alpha -= fadeSpeed * deltaTime;
            if (p.alpha < 0) p.alpha = 0;
        });

        // Build gradients
        const gradients = trail
            .filter(p => p.alpha > 0)
            .map(p => {
                const stretch = Math.min(50, Math.hypot(p.vx, p.vy) * 0.5);
                return `
                    radial-gradient(
                        ${200 + stretch}px circle at ${p.x}px ${p.y}px,
                        rgba(0, 20, 60, ${p.alpha * 0.3}),
                        transparent 70%
                    )
                `;
            });

        bg.style.background = gradients.join(",");
    }

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
