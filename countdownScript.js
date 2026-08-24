// Retrives Elements by ID defiend in HTML
const hourId = document.getElementById("hour")
const minuteId = document.getElementById("minute")
const secondId = document.getElementById("second")
const startButton = document.getElementById("startButton")

let hour = 0
let minute = 0
let second = 0
let time = 0

let running = false // Used for Running the Timer wherever necessary

// Dictionary used for mapping each number to which 7-Segment Parts to Display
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

// Used for setting the 7-segment display
function setTime() {
    hour = Number(hourId.value)
    minute = Number(minuteId.value)
    second = Number(secondId.value)

    time = (hour * 3600) + (minute * 60) + second // Converts the Time into Seconds and then back into the 7-segment format to be displayed

    hour = Math.floor(time / 3600)
    minute = Math.floor((time / 60) % 60)
    second = Math.floor(time % 60)
    running = false

    displayTime()
}

// Starts the Timer when the button is pressed
function startTime() {
    running = !running
    startButton.textContent = (running && time > 0) ? "Pause" : "Start"
    timerUpdate()
}

// Decrements the Timer based on the Time (Converted in Seconds and then converted back into HH:MM:SS format)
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
        startButton.textContent = "Start"
    }
}

// Sets the Timer back to its default setting
function resetTime() {
    startButton.textContent = "Start"
    setTime()
    displayTime()
}

// Displays the Timer in the 7-Segment Format
function displayTime() {
    let numberString = hour.toString().padStart(2, "0") + minute.toString().padStart(2, "0") + second.toString().padStart(2, "0")

    // Each Time displays the digit per number string to be shown for each digit
    for (let i = 0; i < numberString.length; i++) {
        let digit = parseInt(numberString[i])
        let supply = document.querySelector(`#digit-${i}`)
        if (!supply) continue
        let segment = supply.querySelectorAll(".segment")

        segment.forEach(seg => {
            seg.classList.remove("on")
        })

        const lights = digits[digit]
        // Displays the Section based on the digit shown
        lights.forEach(lit => {
            const target = supply.querySelector(`.segment.${lit}`)

            if (target) {
                target.classList.add("on")
            }
        })
    }
}

setInterval(timerUpdate, 1000) // Updates after every second
document.addEventListener("DOMContentLoaded", () => {setTime()}) //Displays all the content when the Web Page is Loading