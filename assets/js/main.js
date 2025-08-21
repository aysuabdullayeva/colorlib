function getDate() {
    let date = new Date();
    let day = document.getElementById("day")
    let hour = document.getElementById("hour")
    let minute = document.getElementById("minute")
    let second = document.getElementById("second")

    day.innerHTML = ""
    day.innerHTML = date.getDate()
    hour.innerHTML = ""
    hour.innerHTML = date.getHours()
    minute.innerHTML = ""
    minute.innerHTML = date.getMinutes()
    second.innerHTML = ""
    second.innerHTML = date.getSeconds()
}

setInterval(() => {
    getDate()

}, 1000)
