const answer = document.getElementById("answer");
const noButton = document.getElementById("no");



function yesAnswer(){

    answer.innerHTML =
    "❤️ You just made me the happiest person! 🌹<br><br>" + 
    "i can't wait to create so many memories";


    createHearts();


    document.querySelector(".question").style.transform =
    "scale(1.05)";


    setTimeout(()=>{

        document.querySelector(".question").style.transform =
        "scale(1)";

    },500);

}




function noAnswer(){


    answer.innerHTML =
    "Thank you for being honest ❤️";


    noButton.style.position="absolute";


    noButton.style.left =
    Math.random()*250 + "px";


    noButton.style.top =
    Math.random()*100 + "px";

}




function createHearts(){


    for(let i=0; i<40; i++){


        let heart=document.createElement("div");


        heart.innerHTML="❤️";


        heart.style.position="fixed";

        heart.style.left=
        Math.random()*100+"vw";


        heart.style.top="80vh";


        heart.style.fontSize=
        Math.random()*30+20+"px";


        heart.style.zIndex="999";


        heart.style.transition="3s";


        document.body.appendChild(heart);



        setTimeout(()=>{


            heart.style.transform=
            `translateY(-${Math.random()*700+200}px)
             rotate(${Math.random()*360}deg)`;


            heart.style.opacity="0";



        },100);




        setTimeout(()=>{

            heart.remove();

        },3000);



    }


}




// Smooth scrolling when opening

window.onload=function(){

    document.body.style.opacity="0";


    setTimeout(()=>{

        document.body.style.transition="1s";

        document.body.style.opacity="1";

    },100);


};