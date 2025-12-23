const header=document.querySelector(".header")
const footer=document.querySelector(".footer")
const main=document.querySelector(".main")

let color=""
let textColor=""

if ( localStorage.getItem("bg-color") !== null) (localStorage.getItem("text-col") !== null    )
{
    color=localStorage.getItem("bg-color")

    header.style.background=color
    main.style.background=color
    footer.style.background=color

    textColor=localStorage.getItem("text-col")

    header.style.color=textColor
    main.style.color=textColor
    footer.style.color=textColor
}


function choiceDark() {
    header.style.background="black"
    header.style.color="black"
    header.style.transition="1s ease-out 0.5s"

    footer.style.background="black"
    footer.style.color="black"
    footer.style.transition="1s ease-out 0.5s"

    main.style.background="black"
    main.style.color="black"
    main.style.transition="1s ease-out 0.5s"

    localStorage.setItem("bg-color", "black") 
    localStorage.setItem("text-col", "blue") 

}  
function choiceWhite(){
    header.style.background="orange"
    header.style.color="black"
    header.style.transition="1s ease-out 0.5s"

    footer.style.background="orange"
    footer.style.color="black"
    footer.style.transition="1s ease-out 0.5s"

    main.style.background="orange"
    main.style.color="black"
    main.style.transition="1s ease-out 0.5s"

    localStorage.setItem("bg-color", "orange") 
    localStorage.setItem("text-col", "yellow")
    
    
}