import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

export function gsapAnimations() {

    if (document.querySelector("#accueil")) {
        let tableauHeroTitle = SplitText.create("#hero-title", { type: "chars" });
        let tableauHeroDesc = SplitText.create("#hero-text", { type: "words" });

        gsap.timeline()
        .from(tableauHeroTitle.chars, {
            x: -50,
            opacity: 0,
            stagger: 0.02,
            duration: 0.5,
            ease: "back"
        })

        .from(tableauHeroDesc.words, {
            y: 15,
            opacity: 0,
            stagger: 0.05,
        })

        .fromTo("#hero-button_left", { opacity: 0, scale: 0.3 }, { 
            opacity: 1, scale: 1, duration: 0.5, ease: "back" 
        })

        .fromTo("#hero-button_right", { opacity: 0, scale: 0.3 }, { 
            opacity: 1, scale: 1, duration: 0.5, ease: "back" 
        }, "-=0.25")

        .from("#stats", { yPercent: 20, opacity: 0, duration: 1 })
    }

    if (document.querySelector("#jeu")) {
        gsap.timeline()
        .from("#exploration", { y: 25, opacity: 0, duration: 0.5, ease: "Back.easeOut" })
        .from("#reflexion", { y: 25, opacity: 0, duration: 0.5, ease: "Back.easeOut" }, "-=0.25")
        .from("#discretion", { y: 25, opacity: 0, duration: 0.5, ease: "Back.easeOut" }, "-=0.25")
        .from("#controls", { y: 25, opacity: 0, duration: 0.7, ease: "back" }) 

        let progress = gsap.timeline({
            scrollTrigger: {
                trigger: "#progress",
                start: "top top",
                end: "+=1000",
                pin: true,
                scrub: 1,
                snap: 0.25,
            },
        });

        
        progress.fromTo("#progress-title", {opacity: 1, xPercent: 0}, {opacity: 0, yPercent: 200, duration: 0.25})
        progress.fromTo("#niveau0", {opacity: 0, xPercent: -200}, {opacity: 1, xPercent: 0, duration: 0.25}, "<")
        progress.fromTo("#line-full", { scaleX: 0, }, { scaleX: "25%", duration: 0.25 }, "<")
        progress.fromTo("#niveau0", {opacity: 1, xPercent: 0}, {opacity: 0, xPercent: 200, duration: 0.25})
        progress.fromTo("#niveau1", {opacity: 0, xPercent: -200}, {opacity: 1, xPercent: 0, duration: 0.25}, "<")
        progress.fromTo("#line-full", { scaleX: "25%", }, { scaleX: "50%", duration: 0.25 }, "<")
        progress.fromTo("#niveau1", {opacity: 1, xPercent: 0}, {opacity: 0, xPercent: 200, duration: 0.25})
        progress.fromTo("#niveau2", {opacity: 0, xPercent: -200}, {opacity: 1, xPercent: 0, duration: 0.25}, "<")
        progress.fromTo("#line-full", { scaleX: "50%", }, { scaleX: "75%", duration: 0.25 }, "<")
        progress.fromTo("#niveau2", {opacity: 1, xPercent: 0}, {opacity: 0, xPercent: 200, duration: 0.25})
        progress.fromTo("#niveau3", {opacity: 0, xPercent: -200}, {opacity: 1, xPercent: 0, duration: 0.25}, "<")
        progress.fromTo("#line-full", { scaleX: "75%", }, { scaleX: "100%", duration: 0.25 }, "<")
      
        const vitrine = document.querySelector("#vitrine");

        if (vitrine) {
        const camera = { theta: 0 };

        gsap.to(camera, {
            theta: 360,
            duration: 6,
            ease: "none",
            repeat: -1,
            onUpdate: () => {
            vitrine.cameraOrbit = `${camera.theta}deg 45deg 105%`
            }
        })
        }

        let book = gsap.timeline({
            scrollTrigger: {
                trigger: "#book-container",
                start: "top top",
                end: "+=1000",
                pin: true,
                scrub: 1,
                snap: 0.25,
            },
        });

        let tableauBook = SplitText.create("#book-text", { type: "chars" });

        book.fromTo("#book-text-container", {opacity: 0, yPercent: 50}, {opacity: 1, yPercent: 0, duration: 0.5})
        book.fromTo("#vitrine", {opacity: 1}, {opacity: 0.5, duration: 0.5}, "<")
        book.from(tableauBook.chars, {
                    y: 100,
                    opacity: 0,
                    stagger: 0.02,
                    duration: 0.5,
                    ease: "back"
                })

    }

    if (document.querySelector("#contact")) {

        gsap.timeline()
        .from("#mail", { opacity: 0, yPercent: 30, duration: 0.5 })
        .from("#subject", { opacity: 0, yPercent: 30, duration: 0.5 }, "-=0.25")
        .from("#message", { opacity: 0, yPercent: 30, duration: 0.5 }, "-=0.25")
        .fromTo("#button-form", { opacity: 0, scale: 0.3 }, { opacity: 1, scale:1, duration: 0.5, ease: "back" })
        
    }
}