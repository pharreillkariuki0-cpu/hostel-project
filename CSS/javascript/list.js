document.addEventListener('DOMContentLoader',sayhi())
function sayhi() {
    alert("Hello, Kariuki")
}
const task = (document.getElementById("task"))
const add = (document.getElementById('btn'))
const list = (document.getElementById('list'))

add.addEventListener("click",function(){
    const task=input.value;
    if(task===""){
        alert("please enter a task!")
    }
    else{
        const li=document.createElement("li")
        li.innerText=task;
        listing.appendChild(li);
        inputText.value="";
    }
})



