const nav=document.querySelector(".nav__list")

const burger=document.querySelector(".burger")

const navLinks=document.querySelectorAll(".nav_item")

function burgerClick()
{
    nav.classList.toggle("nav__list_active")
    burger.classList.toggle("active")
    navLinks.forEach((link,index)=>{
        console.log(index)
        if(link.style.animation)
        {
          link.style.animation=""
        }
        else
        {
            link.style.animation=`burgerAnimation 2s ease forwards ${index/7+0.3}s`
        }
    })
    
}