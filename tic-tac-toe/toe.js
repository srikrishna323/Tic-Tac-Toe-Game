let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newGame=document.querySelector("#new-game");
let msgContainer=document.querySelector(".msg-conatainer");
let msg=document.querySelector("#msg");
let turnO=true;
let winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];
let count=0;
let win=false;
const resetGame = () => {
    turnO=true;
    enablebox();
    count=0;
    win=false;
    msgContainer.classList.add("hide");
};
const disablebox = () =>{
    for(box of boxes){
        box.disabled=true;
    }
};
const enablebox = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const showWinner =(winner) =>{
    msg.innerText =`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disablebox();
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
        if(turnO){
            box.classList.add("box");
             box.classList.remove("next");
            box.innerText="X";
            turnO=false;
            
            
        }else{
            box.classList.add("next");
            box.classList.remove("box");
            box.innerText="O";
            box.classList.add
            turnO=true; 
        }
        box.disabled=true;
        
        checkWinner();
    });
});

const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
       
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                count=0;
                win=true;
                showWinner(pos1Val);
            }
            else if(count==9&&win===false){
               drawGame();
            }
        }
    }
};
const drawGame = () =>{
    msg.innerText="Draw Game";
    msgContainer.classList.remove("hide");
    disablebox();
}
newGame.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);