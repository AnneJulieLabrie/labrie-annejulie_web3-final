import "./style.css"
import "./contact.js"
import "./barba.js"
import { gsapAnimations } from "./gsap.js"
import '@fontsource-variable/josefin-sans';
import '@fontsource/cinzel-decorative';
import "@google/model-viewer"

gsapAnimations()

const interrupteur = document.querySelector("#theme")

if (localStorage.getItem("theme") === "light") {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "light")
  } else {
    localStorage.setItem("theme", "dark")
  }
})

const btnAudio = document.querySelector("#btnAudio")
const audio = document.querySelector("#audio")

btnAudio.addEventListener("click", ()=> {

  if(audio.paused) {
    audio.currentTime = 0
    audio.play()
  }

  else {
    audio.pause()
  }
    
})
