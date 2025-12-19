// Menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click',()=>{navLinks.classList.toggle('active');});

// Fade-in on scroll
const faders=document.querySelectorAll('section');
const appearOptions={threshold:0.2,rootMargin:"0px 0px -50px 0px"};
const appearOnScroll=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
    });
},appearOptions);
faders.forEach(fader=>{appearOnScroll.observe(fader);});

// Particles.js config
particlesJS("particles-js",{
    "particles":{
        "number":{"value":120},
        "color":{"value":"#FFD700"},
        "shape":{"type":"circle"},
        "opacity":{"value":0.7},
        "size":{"value":4},
        "line_linked":{"enable":true,"distance":150,"color":"#FFD700","opacity":0.3,"width":1},
        "move":{"enable":true,"speed":2,"direction":"none","random":false,"straight":false,"out_mode":"bounce"}
    },
    "interactivity":{"events":{"onhover":{"enable":true,"mode":"grab"},"onclick":{"enable":true,"mode":"push"}}},
    "retina_detect":true
});

// Mouse Parallax Effect (3D)
document.addEventListener('mousemove',(e)=>{
    const layers=document.querySelectorAll('.feature,.hero-content,.container h2,.container p, footer .footer-container a');
    const x=(e.clientX/window.innerWidth)-0.5;
    const y=(e.clientY/window.innerHeight)-0.5;
    layers.forEach(layer=>{
        layer.style.transform=`translate(${x*20}px,${y*20}px)`;
    });
});