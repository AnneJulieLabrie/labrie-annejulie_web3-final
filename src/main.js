import "./style.css"
import { gsapAnimations } from "./gsap.js"
import '@fontsource-variable/josefin-sans';
import '@fontsource/cinzel-decorative';

gsapAnimations()

const interrupteur = document.querySelector("#theme")

if (localStorage.getItem("theme") === "dark") {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "dark")
  } else {
    localStorage.setItem("theme", "light")
  }
})
