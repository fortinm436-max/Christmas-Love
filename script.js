function continuePage() {
    document.getElementById("content").innerHTML =`
    
    <div class="decoration">&#10084</div>

    <h1>Question 1</h1>

    <h2>Do you love me?</h2>

    <div class="question">
     
        <button class="answer" onclick="questionTwo()">
            YES &#10084
        </button>
        
        <button class="answer" onclick="questionTwo()">
            YES &#129392
        </button>
        
    </div>    
    `
}


function questionTwo() {
    document.getElementById("content").innerHTML = `
    
       <div class="decoration">&#127873</div>

       <h1>Question 2</h1>

       <h2>
           Are you ready for a Christmas surprise?
       </h2>
       
       <div class="question">

           <button class="answer" onclick="finalMessage()">
               YES &#10084
           </button>
           
           <button class="answer" onclick="finalMessage()">
               YES &#10084
           </button>
           
        </div>

    `;

}


function finalMessage() {

    document.getElementById("content").innerHTML = `
    
    <div class="decoration">&#127876 &#10084</div>

    <h1>Merry Christmas My Love &#10084</h1>

    <h2>My Christmas Wish &#10084</h2>

    <p>

       My Darling,

       This Christmas, I want you to know how special
       you are to me.

       You bring happiness into my life, and I am so 
       grateful to have you by my side.

       I wish you endless happiness, beautiful moments
       and unforgettable memories.
       
       May this Christmas bring us even closer together
       You are my girl 

       Merry Christmas Darling &#10084

       I LOVE YOU SO MUCH &#10084

    </p>
    
    <div class="decoration">&#10084 &#127873</div>

    `;

}



function createsnow() {
    const snow = document.creatorElement("div");

    snow.className = "snow";
    snow.innerHTML = "&#10052";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = Math.random() * 15 + 10 + "px";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 7000);

}

setInterval(createsnow, 300);


