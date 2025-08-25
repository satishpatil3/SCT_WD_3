let boxes=document.querySelectorAll(".box");
let restbutton=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#newgame-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO = true;           

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame=()=>{
    turnO =true;
    enableboxes();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            box.style.color="#FFA69E";
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color="#38023B";
            turnO=true;
        }
        box.disabled=true;

        checkWinner();
    });
});

const disableboxes=() =>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableboxes=() =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showwinner = (winner) =>{
    msg.innerText=`congratulations winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const checkWinner=()=>{
    let isWinnerFound = false;

    for(let pattern of winPatterns){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;

        if(posval1 !="" && posval2 !="" && posval3 !=""){
            if(posval1 === posval2 && posval2 === posval3){
                showwinner(posval1);
                isWinnerFound = true;
                break;
            }
        }
    }    

    
    if(!isWinnerFound){
        let allFilled = true;
        boxes.forEach((box)=>{
            if(box.innerText===""){
                allFilled = false;
            }
        });

        if(allFilled){
            msg.innerText="Match Draw! Restart Game";
            msgcontainer.classList.remove("hide");
            disableboxes();
        }
    }
};

newgamebtn.addEventListener("click",resetGame);
restbutton.addEventListener("click",resetGame);

