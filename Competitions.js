
competing = document.getElementById("competeInfoButton");
competing.addEventListener("click", uncoverInfo);
function uncoverInfo(){
    var helpfulCompInfo = document.createElement("p");
    helpfulCompInfo.innerHTML = "Competing make us better because when we lose, we learn from our mistakes, or we learn from other people and teams. Comepting is a chance to test out our robots, machines, and software against others. .";
    document.body.appendChild(helpfulCompInfo);
}
