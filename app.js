let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newbtn = document.querySelector("#newbtn");
let msg= document.querySelector(".msg");
let msg1= document.querySelector("#msg1");
let turnO =true; //playerX,playerO
const winpattern =[[0,3,6],[0,1,2],
[0,4,8],[1,4,7],[6,7,8],
[3,4,5],[2,5,8],[2,4,6]];


const resetGame = ()=>{
    turnO = true;
    enableboxes();
    msg.classList.add("hide");

};


boxes.forEach((box) =>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO===true){
        box.innerText = "O";
        turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled =true;

        checkwinnner();
    });
});


const disabledboxes = ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};


const enableboxes = ()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};


const showwinner = (winner)=>{
    msg1.innerText=`Congratulation , winner is ${winner}`;
    msg.classList.remove("hide");
    disabledboxes();
};


const checkwinnner=()=>{
    for(let pattern of winpattern){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

    if(pos1val != "" && pos2val!="" && pos3val !="")
    {
        if(pos1val==pos2val && pos2val==pos3val)
        {
            console.log("winner", pos1val);
            showwinner(pos1val);

        }
      }
    }

};
newbtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);



