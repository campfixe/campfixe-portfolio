document.addEventListener("DOMContentLoaded", () => {

    // ======================
    // IMAGE LIGHTBOX
    // ======================

    const overlay = document.createElement("div");

    overlay.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.92);
        display:none;
        justify-content:center;
        align-items:center;
        z-index:9999;
        cursor:pointer;
    `;

    const image = document.createElement("img");

    image.style.maxWidth = "90%";
    image.style.maxHeight = "90%";
    image.style.borderRadius = "16px";

    overlay.appendChild(image);

    document.body.appendChild(overlay);

    document.querySelectorAll(".portfolio-grid img").forEach(img => {

        img.addEventListener("click", () => {

            image.src = img.src;

            overlay.style.display = "flex";

        });

    });

    overlay.addEventListener("click", () => {

        overlay.style.display = "none";

    });

    // ======================
    // VIDEO HOVER PLAY
    // ======================

    document.querySelectorAll(".portfolio-grid video").forEach(video => {

        video.addEventListener("mouseenter", () => {

            video.play();

        });

        video.addEventListener("mouseleave", () => {

            video.pause();

            video.currentTime = 0;

        });

    });

    // ======================
    // SMOOTH SCROLL
    // ======================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

});