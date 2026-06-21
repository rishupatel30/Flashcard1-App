let cards=[

{
q:"Who created JavaScript?",
a:"Brendan Eich",
c:"Programming"
},

{
q:"Largest planet?",
a:"Jupiter",
c:"Science"
},

{
q:"HTML full form?",
a:"Hyper Text Markup Language",
c:"Web"
},

{
q:"10 x 10 = ?",
a:"100",
c:"Math"
},

{
q:"Brain of computer?",
a:"CPU",
c:"Computer"
}

];


let index=0;
let score=0;


let question=document.getElementById("question");
let answer=document.getElementById("answer");

let card=document.querySelector(".card");



function load(){

card.classList.remove("active");


question.innerHTML=cards[index].q;

answer.innerHTML=cards[index].a;


document.getElementById("category")
.innerHTML=cards[index].c;



document.getElementById("bar")
.style.width=((index+1)/cards.length)*100+"%";

}



function flipCard(){

card.classList.toggle("active");

}



function showAnswer(){

flipCard();

score++;

document.getElementById("score")
.innerHTML="Score: "+score;

}



function next(){

index++;

if(index==cards.length){

index=0;

}

load();

}



function previous(){

index--;

if(index<0){

index=cards.length-1;

}

load();

}



function restart(){

index=0;

score=0;

document.getElementById("score")
.innerHTML="Score: 0";

load();

}



load();
