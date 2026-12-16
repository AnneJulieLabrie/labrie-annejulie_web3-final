import barba from "@barba/core"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { gsapAnimations } from "./gsap.js"

barba.init({
  transitions: [{

    leave(data) {
      return gsap.to(data.current.container, { opacity: 0, duration: 0.4 })
    },

    enter(data) {
      data.current.container.remove() // Retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
      window.scrollTo(0, 0) // Retourne en haut de la page
      return gsap.from(data.next.container, { opacity: 0, duration: 0.4 })
    },

    after() {
      ScrollTrigger.killAll()
      // Recréer ici les animations de la nouvelle page. Exemple : 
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

        
        progress.fromTo("#niveau0", {opacity: 0, xPercent: -200}, {opacity: 1, xPercent: 0, duration: 0.25})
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
            vitrine.cameraOrbit = `${camera.theta}deg 45deg 95%`
            }
        })
        }
        
    }

    if (document.querySelector("#contact")) {

        gsap.timeline()
        .from("#mail", { opacity: 0, yPercent: 30, duration: 0.5 })
        .from("#subject", { opacity: 0, yPercent: 30, duration: 0.5 }, "-=0.25")
        .from("#message", { opacity: 0, yPercent: 30, duration: 0.5 }, "-=0.25")
        .fromTo("#button-form", { opacity: 0, scale: 0.3 }, { opacity: 1, scale:1, duration: 0.5, ease: "back" })
        
    }
}
    }

  }]
})

gsapAnimations()