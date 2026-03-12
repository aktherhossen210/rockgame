function game (){
    let userValueInput = document.getElementById('name').value;
    document.getElementById('name').value = "";
    if (!userValueInput){
        return;
    }
       

    let userValue = userValueInput.toLowerCase();

    if(userValue !== 'rock' && userValue !== 'scissor' && userValue !== 'paper'){
        document.getElementById('game__container').innerHTML = `Type a name among paper, rock or scissor.`;
        return;
    }

    let computerValue;
    let randomNumber = Math.random()*3;
    let computerInput = Math.floor(randomNumber)+1;

    switch(computerInput){
        case 1:
            computerValue ='rock';
            break;
        case 2:
            computerValue = 'paper';
            break;

        case 3:
            computerValue ='scissor';

    }


    if (
        (userValue ==='rock' && computerValue ==='scissor')||
        (userValue === 'paper' && computerValue === 'rock')||
        (userValue === 'scissor' && computerValue === 'paper')){
            document.getElementById('game__result').innerHTML = `YOU WON THE MATCH! CONGRATULATION.!`;
        }
    
    else if  (
        (userValue ==='scissor' && computerValue ==='rock')||
        (userValue === 'rock' && computerValue === 'paper')||
        (userValue === 'paper' && computerValue === 'scissor')
    ){
        document.getElementById('game__result').innerHTML = `You Lost The MATCH`;
    }

    else if(userValue===computerValue){
        document.getElementById('game__result').innerHTML =`MATCH is tie.`
    }







    document.getElementById('userValue').innerHTML= `Your choice is ${userValue}`;
    document.getElementById('computerInput').innerHTML= `Your opponent choice is ${computerValue} <button onclick="resetGame()">Play Again</button>`;

    








}



document.getElementById("submitbtn").addEventListener("click", game);

function resetGame() {
    // Clear everything for a fresh start
    document.getElementById('name').value = "";
    document.getElementById('game__result').innerHTML = "";
    document.getElementById('userValue').innerHTML = "";
    document.getElementById('computerInput').innerHTML = "";
}