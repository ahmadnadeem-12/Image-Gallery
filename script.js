const gallery = document.querySelector(".gallery")
const back = document.querySelector(".back")
const next = document.querySelector(".next")

gallery.addEventListener("wheel",(e)=>{
    e.preventDefault()
    gallery.scrollLeft+=e.deltaY;
})

back.addEventListener("click",(e)=>{
    e.preventDefault()
    gallery.style.scrollBehavior="smooth"
    gallery.scrollLeft-=900
})
next.addEventListener("click",(e)=>{
    e.preventDefault()
    gallery.style.scrollBehavior="smooth"
    gallery.scrollLeft+=900
})  
