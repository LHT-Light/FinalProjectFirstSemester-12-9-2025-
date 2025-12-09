background = document.getElementById("background");
background.addEventListener("keyup", changeBackgroundColor);
function changeBackgroundColor(){
    background.setAttribute("style","background-color: yellow");
}



