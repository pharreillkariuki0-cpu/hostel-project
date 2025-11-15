document.addEventListener('DOMContentLoaded',sayHi)
function sayHi() {
    alert("Hello Kariuki")
}

const firstButton=document.getElementById("first-button")
firstButton.addEventListener("click", sayBye)
function sayBye() {
    alert("Bye Kariuki")
}

log=document.getElementById("username")
log.addEventListener("focus", () => {
    log.style.backgroundColor = "red"
})
