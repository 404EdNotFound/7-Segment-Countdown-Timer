const hourId = document.getElementById("hour")
const minuteId = document.getElementById("minute")
const secondId = document.getElementById("second")
const startButton = document.getElementById("startButton")

let hour = 0
let minute = 0
let second = 0
let time = 0

let running = false

const digits = {
    0: ["a", "b", "c", "d", "e", "f"],
    1: ["b", "c"],
    2: ["a", "b", "g", "e", "d"],
    3: ["a", "b", "c", "d", "g"],
    4: ["f", "g", "b", "c"],
    5: ["a", "f", "g", "c", "d"],
    6: ["a", "f", "e", "d", "c", "g"],
    7: ["a", "b", "c"],
    8: ["a", "b", "c", "d", "e", "f", "g"],
    9: ["a", "b", "c", "d", "f", "g"]
  }

function setTime() {
    hour = Number(hourId.value)
    minute = Number(minuteId.value)
    second = Number(secondId.value)

    time = (hour * 3600) + (minute * 60) + second

    hour = Math.floor(time / 3600)
    minute = Math.floor((time / 60) % 60)
    second = Math.floor(time % 60)
    running = false

    displayTime()
}

function startTime() {
    running = !running
    startButton.textContent = (running && time > 0) ? "Pause" : "Start"
    timerUpdate()
}

function timerUpdate() {

    if (running && time > 0) {
    time--

    hour = Math.floor(time / 3600)
    minute = Math.floor((time / 60) % 60)
    second = Math.floor(time % 60)
    displayTime()
    }

    else {
        running = false
    }
}

function resetTime() {
    setTime()
    displayTime()
}

function displayTime() {
    let numberString = hour.toString().padStart(2, "0") + minute.toString().padStart(2, "0") + second.toString().padStart(2, "0")

    for (let i = 0; i < numberString.length; i++) {
        let digit = parseInt(numberString[i])
        let supply = document.querySelector(`#digit-${i}`)
        if (!supply) continue
        let segment = supply.querySelectorAll(".segment")

        segment.forEach(seg => {
            seg.classList.remove("on")
        })

        const lights = digits[digit]

        lights.forEach(lit => {
            const target = supply.querySelector(`.segment.${lit}`)

            if (target) {
                target.classList.add("on")
            }
        })
    }
}

setInterval(timerUpdate, 1000)
document.addEventListener("DOMContentLoaded", () => {setTime()})