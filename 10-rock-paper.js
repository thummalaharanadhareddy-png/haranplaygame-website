const score= JSON.parse(localStorage.getItem('score'))||{
        wins:0,
        losses:0,
        ties:0
    };
    scoreupdate();
     

       /* if (score == null){
            score={
                wins:0,
                losses:0,
                ties:0
            }
        }*/

        

        function playgame(playerMove){
            const computerMove = pickcomputerMove();
 


            if(playerMove === 'scissors'){
                  if (computerMove ==='rock') {
                        result='you lose';
                    }
                    else if (computerMove === 'paper') {
                        result='you win';
                    }
                    else if (computerMove === 'scissors') {
                        result='Tie';
                    }
                }
                
                else if(playerMove === 'rock'){
                if (computerMove ==='rock') {
                result='tie';
                }
                else if (computerMove === 'paper') {
                result='you lose';
                }
                else if (computerMove === 'scissors') {
                result='you win';
                }
                                        
                }
                else if(playerMove === 'paper'){
                    if (computerMove ==='rock') {
                            result='you win';
                        }
                        else if (computerMove === 'paper') {
                            result='Tie';
                        }
                        else if (computerMove === 'scissors') {
                            result='you lose';
                        }

                }
                  if(result === 'you win') {
                        score.wins+=1;
                    }
                    else if(result === 'you lose'){
                        score.losses+=1;
                    }
                    else if(result === 'Tie'){
                        score.ties+=1;
                    }
                    localStorage.setItem('score', JSON.stringify(score));

                     scoreupdate();
                      
                     document.querySelector('.js-result').innerHTML=result;
                     document.querySelector('.js-moves').innerHTML=`you <img src="images/${playerMove}-emoji.png" 
                     class="move-icon"> vs <img src="images/${computerMove}-emoji.png" class="move-icon"> computer`;
                     
                }

                

            

        
        

        
        function scoreupdate(){
            document.querySelector('.js-score')
    .innerHTML=`wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}   `;


        }
        
        
       function pickcomputerMove() {
        const randomNumber = Math.random();
          
        if( randomNumber >=0 && randomNumber <1/3){
            computerMove = 'rock';
        }
        else if(randomNumber >=1/3 && randomNumber <2/3){
            computerMove = 'paper';
        }
        else if(randomNumber >=2/3 && randomNumber <1){
            computerMove = 'scissors';
        }
        return computerMove;
        

    
    }
  
       