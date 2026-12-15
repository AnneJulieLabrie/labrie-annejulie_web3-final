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
            stagger: 0.05
        })
        .fromTo("#hero-button_left", { opacity: 0, scale: 0.3 }, { 
            opacity: 1, scale: 1, duration: 0.5, ease: "back" 
        })

        .fromTo("#hero-button_right", { opacity: 0, scale: 0.3 }, { 
            opacity: 1, scale: 1, duration: 0.5, ease: "back" 
        }, "-=0.25")
    }

    if (document.querySelector("#jeu")) {


        /* gsap.timeline()
        .from("#exploration", { y: 25, opacity: 0, duration: 0.5, ease: "Back.easeOut" })
        .from("#reflexion", { y: 25, opacity: 0, duration: 0.5, ease: "Back.easeOut" }, "-=0.25")
        .from("#discretion", { y: 25, opacity: 0, duration: 0.5, ease: "Back.easeOut" }, "-=0.25")
        .from("#controls", { y: 25, opacity: 0, duration: 0.7, ease: "back" }) */

       gsap.to("#line-full", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: "#progress-container",
            start: "top top",
            end: "+=1000", // l'animation termine quand 3333px ont été scrollé
            pin: true,
            scrub: 1,
            markers: true,
        },
        });
        

    }

}