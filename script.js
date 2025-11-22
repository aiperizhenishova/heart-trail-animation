const bodyEl = document.querySelector("body")

bodyEl.addEventListener("mousemove", (event) =>{
    const x = event.offsetX
    const y = event.offsetY

    const spanELement = document.createElement("span");
    spanELement.style.left = x + "px";
    spanELement.style.top = y + "px";

    const size = Math.random()*100;
    spanELement.style.width = size + "px";
    spanELement.style.height = size + "px";


    bodyEl.appendChild(spanELement);     
    setTimeout(() => {
        spanELement.remove();
    }, 3000);
});