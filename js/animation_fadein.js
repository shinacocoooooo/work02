const fadeinImg = (entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const keyframes = {
                opacity: [0, 1],
               translate: ['0 30px', 0],
            };
            const options = {
                duration: 1000,
                fill: 'forwards',
                easing: 'ease-in-out',
            };
            setTimeout(() => {
                entry.target.animate(keyframes, options);
                observer.unobserve(entry.target);
            }, index * 300); 
        }
    });
};

const fadeinObserver = new IntersectionObserver(fadeinImg, { threshold: 0.5 });

document.querySelectorAll(".fadein").forEach(element => {
	element.style.opacity = 0
    fadeinObserver.observe(element);
});

