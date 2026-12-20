let seconds = 30
let running = false

function startTime() {
    if (!running) {
        running = true
    }
    updateTime()
}

function stopTime() {
    running = false
    updateTime()
}

function resetTime() {
    seconds = 30
    running = false
    updateTime()
}

function updateTime() {
    if (running && seconds > 0) {
        seconds--
    }

    console.log(seconds)
}

setInterval(updateTime(), 1000)