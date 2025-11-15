 document.addEventListener('DOMContentLoaded', sayHi())
 function sayHi() {
     alert ('Hello Mars')
 }
 const firstButton=document.getElementById("first-button")
 firstButton.addEventListener("click",sayBye)
 function sayBye() {
     alert("Bye guys")
 }

const log=document.getElementById("username")
log.addEventListener("focus",() => {
    log.style.backgroundColor ='red'
})