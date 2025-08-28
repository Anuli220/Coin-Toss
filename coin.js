let player1score = 0;
let player2score = 0;
let currentPlayer = 1;
let gameActive = true;
const winningScore = 10;

function tossCoin(){

    // if the gameActive is false, then we will return

    if(gameActive == false){
        return;
    }

    const coin = document.getElementById("coin");
    const result = document.getElementById("result");
    const tossBtn = document.getElementById("tossBtn");

    tossBtn.disabled = true;

    // First you get a random result of a toss using the math.random and the math.floor
    const tossCoin = Math.floor(Math.random()*2);

    // create another variable of a toss result, and if the toss value is 0, then it will be heads, otherwise tails

    const tossResult = tossCoin === 0? "heads":"tails"; 

    // Target the coin id and change the text content, if it is 0, give an emoji, and if it's 1, give a different one

    setTimeout(()=>{
        coin.textContent = tossCoin === 0? "😊":"😔";
        result.textContent = `Player ${currentPlayer} got ${tossResult}`;
        if(tossCoin === 0){
          if(currentPlayer === 1){
            player1score++;
            document.getElementById("player1").textContent = player1score;
            document.getElementById("player1History").innerHTML += `got: ${tossResult}.<br>`;
          }else{
            player2score++;
            document.getElementById("player2").textContent = player2score;
            document.getElementById("player2History").innerHTML += `got: ${tossResult}. <br>`;
          }
        }else{
            if(currentPlayer === 1){
                document.getElementById("player1History").innerHTML += `got: ${tossResult}. <br>`;
            }else{
                document.getElementById("player2History").innerHTML += `got: ${tossResult}. <br>`;
            }
        }
        if(player1score >= winningScore || player2score >= winningScore){
            document.getElementById("winningMsg").textContent = `player ${currentPlayer} wins!`;
            gameActive = false;
        }else{
            currentPlayer = currentPlayer === 1? 2:1; 
            document.getElementById("player1Panel").classList.toggle("active");
            document.getElementById("player2Panel").classList.toggle("active");
            tossBtn.disabled = false;
            tossBtn.textContent = `player ${currentPlayer} toss`;
        }
    },700)

    // Target the currnet player, if te current player is 1, then add the player1score, otherwise make change for the player2Score

    // If any player1score/player2score passes the winning Score, then announce
}

// try out the reset game function

function resetGame(){
    player1score = 0;
    player2score = 0;
    currentPlayer = 1;
    gameActive = true;
    document.getElementById("player1").textContent = "0";
    document.getElementById("player2").textContent = "0";
    document.getElementById("player1History").innerHTML = "";
    document.getElementById("player2History").innerHTML = "";
    document.getElementById("winningMsg").textContent = "";
    document.getElementById("result").textContent = "";
    document.getElementById("coin").textContent = "📀";
    document.getElementById("player1Panel").classList.add("active");
    document.getElementById("player2Panel").classList.remove("active");
    document.getElementById("tossBtn").textContent = "Player 1 toss";
    document.getElementById("tossBtn").disabled = false;
}

document.getElementById("tossBtn").addEventListener("click",tossCoin);
document.getElementById("resetBtn").addEventListener("click",resetGame);