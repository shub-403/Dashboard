document.addEventListener("DOMContentLoaded", () => {
  const ease = "power4.inOut";

  const blocks = document.querySelectorAll(".block");

  blocks.forEach((block, index) => {
    const col = index % 5;
    const row = Math.floor(index / 5);

    block.style.backgroundPosition = `${-((col * window.innerWidth) / 5)}px ${-((row * window.innerHeight) / 2)}px`;
  });

  document.querySelectorAll(".trans").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();


      const href = link.getAttribute("href");

      if (href && !href.startsWith("#") && href !== window.location.pathname) {
        animateTransition().then(() => {
          window.location.href = href;
        });
      }
    });

    revealTransition().then(() => {
      gsap.set(".block", { visibility: "hidden" });
    });

    function revealTransition() {
      return new Promise((resolve) => {
        gsap.set(".block", {
            visibility:"visible",
             scale: 1 
            });
        gsap.to(".block", {
          scaleY: 0,
          duration: 1,
          stagger: {
            each: 0.1,
            from: "start",
            grid: "auto",
            axis: "x",
          },
          ease: ease,
          onComplete: () =>{
            gsap.set(".block" , {
                visibility:"hidden"
            });
            resolve();
          },
        });
      });
    }

    function animateTransition() {
      return new Promise((resolve) => {
        gsap.set(".block", { visibility: "visible", scaleY: 0 });
        gsap.to(".block", {
          scaleY: 1,
          duration: 1,
          stagger: {
            each: 0.1,
            from: "start",
            grid: [2, 5],
            axis: "x",
          },
          ease: ease,
          onComplete: resolve,
        });
      });
    }
  });
});
