let gameseq=[];
let userseq=[];
let started=false;
let level=0;
let btns=["red","pink","yellow","green"];
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is strted");
        started=true;

        levelup();
    }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300)
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },300)
}
function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
   
    let ranIdx=Math.floor(Math.random()*3);
    let rancol=btns[ranIdx];
    let ranbtn=document.querySelector(`.${rancol}`);
    // console.log(ranIdx);
    // console.log(rancol);
    // console.log(ranbtn);
    gameseq.push(rancol);
    console.log(gameseq);
    gameflash(ranbtn);
}
function check(idx){
  //let idx=level-1;
  if(userseq[idx]===gameseq[idx]){
    if(userseq.length==gameseq.length){
        setTimeout(levelup,1000);
    }
    //console.log("same value");
  }else{
    h2.innerHTML=`game over!<b>your score was ${level}</b><br>press any key to start.`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";

    },150);
    reset();
  }
}
function btnpress(){
    //console.log(this);
   let btn=this;
   userflash(btn);
   let usercol=btn.getAttribute("id");
   //console.log(usercol)
   userseq.push(usercol);
   //console.log("level is:",level);
   check(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn")
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}