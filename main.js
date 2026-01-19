function show(){
    document.getElementById("ham-menu").classList.toggle("icon");
    document.getElementById("bar-menu").classList.toggle("change");
}

const barlinks = document.querySelectorAll(".bar-links");
const barmenu = document.getElementById("bar-menu");
const hammenu = document.getElementById("ham-menu");

barlinks.forEach( links => {
    links.addEventListener("click", () =>{
        barmenu.classList.remove("change");   // menu band
        hammenu.classList.remove("icon");     // icon reset
    })
});     

