const cards = [
"🍎",
"🍎",
"🍌",
"🍌",
"🍇",
"🍇",
"🍉",
"🍉"
];


let firstCard="";
let secondCard="";

let lock=false;

let moves=0;

let matched=0;



const board=document.getElementById("gameBoard");

const moveText=document.getElementById("moves");

const message=document.getElementById("message");



// trộn thẻ

function shuffle(){

cards.sort(()=>Math.random()-0.5);

}



// tạo game

function createBoard(){

board.innerHTML="";

cards.forEach(icon=>{


let card=document.createElement("div");

card.classList.add("card");


card.innerHTML=`

<div class="card-inner">

<div class="front">?</div>

<div class="back">${icon}</div>

</div>

`;


card.onclick=()=>flipCard(card,icon);


board.appendChild(card);


});


}



// lật thẻ

function flipCard(card,icon){


if(lock) return;


if(card.classList.contains("flip")) return;


card.classList.add("flip");



if(firstCard==""){

firstCard=icon;

card.firstIcon=icon;


}

else{


secondCard=icon;


moves++;

moveText.innerHTML=moves;



checkMatch(card);



}



}


// kiểm tra đúng sai

function checkMatch(second){


let flipped=document.querySelectorAll(".flip");


if(firstCard==secondCard){


matched+=2;


resetTurn();



if(matched==cards.length){

message.innerHTML="🎉 Bạn thắng!";

}


}

else{


lock=true;


setTimeout(()=>{


flipped.forEach(card=>{

card.classList.remove("flip");

});


resetTurn();


},1000);


}



}




function resetTurn(){

firstCard="";

secondCard="";

lock=false;

}





function resetGame(){


moves=0;

matched=0;

moveText.innerHTML=0;

message.innerHTML="";


shuffle();

createBoard();


}



resetGame();