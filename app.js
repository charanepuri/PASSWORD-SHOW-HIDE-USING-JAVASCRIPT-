let body = document.body

let div_1 = document.createElement("div")
body.appendChild(div_1)
div_1.setAttribute("id","div1")

let heading_1 = document.createElement("h1")
div_1.appendChild(heading_1)
heading_1.textContent = "Enter Your Password"

let input_1 = document.createElement("input")
div_1.appendChild(input_1)
// input_1.setAttribute("placeholder","Your Password")
input_1.setAttribute("type","password")
 
break_1 = document.createElement("br")
div_1.appendChild(break_1)


let button_pass_show = document.createElement("button")
div_1.appendChild(button_pass_show)
button_pass_show.textContent = "SHOW PASSWORD"

button_pass_show.addEventListener("click",()=>{
    input_1.setAttribute("type","text")
    if (button_pass_show.textContent == "SHOW PASSWORD"){
        button_pass_show.textContent = "HIDE PASSWORD"
    }
    else{
        input_1.setAttribute("type","password")
        button_pass_show.textContent = "SHOW PASSWORD"
    }
})