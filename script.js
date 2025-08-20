let hid=document.querySelector(".hid");
let clicker=document.getElementById("pclicker");

clicker.addEventListener("click", () =>{
    hid.classList.toggle("show")
});

function cchoice() {
    let obj ={
        1:"ROCK",
        2:"PAPER",
        3:"SCISSOR"
    }
    let choice=Math.floor((Math.random()*3)+1)
    return (obj[choice])
}


let uchoice=document.querySelectorAll(".choice");
uchoice.forEach(element => {
    element.addEventListener("click", () => {
    let u=(element.textContent)
    let c=cchoice()
    winner(u,c);
    });
});


let mes=document.getElementById("mess")

function winner(user,computer) {
    let winMap = {
        ROCK: "SCISSOR",
        SCISSOR: "PAPER",
        PAPER: "ROCK"
    };

    for (let ele in winMap){
        
        if (user===computer){
            mes.textContent="its a tie";
            break;
        }
        else if(ele==user && winMap[ele]==computer){
            mes.textContent="user wins";
            uuser()
            break;
        }
        else {
            mes.textContent="computer wins";
            ucomputer()
            break;
        }
    }
}


let end=document.querySelector(".end")
let btn=document.querySelector(".btn")

let i=0;
let usercount=document.getElementById("player")
function uuser() {
    i=i+1;
    usercount.textContent="PLAYER SCORE: "+i;
    if (i>=3){
        end.style.display="none";
        btn.classList.remove("hidden")
    }
}

let j=0;
let computercount=document.getElementById("computer")
function ucomputer() {
    j=j+1;
    computercount.textContent="COMPUTER SCORE: "+j;
    if (j>=3){
        end.style.display="none";
        btn.classList.remove("hidden")
    }
}

btn.addEventListener("click", () => {
    location.reload()
})


