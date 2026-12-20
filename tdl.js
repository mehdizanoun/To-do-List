const input_box = document.getElementById("input-box");
const list_cont= document.getElementById("list");
function addTask(){
    if(input_box.value === ''){
        alert("you must write something");
    }else{
        let li = document.createElement("li");
        li.innerHTML = input_box.value;    
        list_cont.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    input_box.value = "";
    saveDta();
}


list_cont.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked"); // toggle donne et supprime class
        saveDta();
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveDta();
    }
}, false);

function saveDta(){
    localStorage.setItem("data", list_cont.innerHTML);

}
//sauvegarder quand on actualise

function showList(){
    list_cont.innerHTML = localStorage.getItem("data");
}
// 
showList();