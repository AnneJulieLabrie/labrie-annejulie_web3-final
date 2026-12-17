import "./style.css"
import { gsapAnimations } from "./gsap.js"
import '@fontsource-variable/josefin-sans';
import '@fontsource/cinzel-decorative';
import "@google/model-viewer"
import "./contact.js"
import "./barba.js"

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

if (document.querySelector("#jeu")) {
  const book = document.querySelector("#book-container")
  const audioBook = document.querySelector("#audio-book")

  book.addEventListener("mouseover", () => {
    audioBook.play()
  });

  book.addEventListener("mouseout", () => {
    audioBook.pause()
  });

}