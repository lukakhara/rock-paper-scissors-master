import React, { useEffect, useState } from "react";
import Shape from "./Shape";
import triangle from "/src/assets/images/bg-triangle.svg";
import rock from "/src/assets/images/icon-rock.svg";
import paper from "/src/assets/images/icon-paper.svg";
import scissors from "/src/assets/images/icon-scissors.svg";
// import lizard from '/src/assets/images/icon-lizard.svg'
// import spock from '/src/assets/images/icon-spock.svg'

const SHAPES = {
  0: { name: "rock", icon: rock, gradient: "rockGradient" },
  1: { name: "paper", icon: paper, gradient: "paperGradient" },
  2: { name: "scissors", icon: scissors, gradient: "scissorsGradient" },
};

const Body = ({setScore}) => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);

  const handlePlayerMove = (move) => {
    const computerMove = Math.floor(Math.random() * 3);
    setPlayerChoice(move);
    setComputerChoice(computerMove);
    setShowComputerChoice(false);
    setShowResults(false); 
  };
  

  useEffect(() => {
  if (playerChoice !== null && computerChoice !== null) {
    const timer = setTimeout(() => {
      const result = (playerChoice - computerChoice + 3) % 3;
      if (result === 1) setScore(prev => prev + 1);
      if (result === 2) setScore(prev => Math.max(0, prev - 1));
    }, 1500);
    return () => clearTimeout(timer);
  }
}, [playerChoice, computerChoice]);

  const calculateWinner = () => {
    if (playerChoice === null || computerChoice === null) return null;
    const result = (playerChoice - computerChoice + 3) % 3;
    return result === 0 ? "Tie" : result === 1 ?  "YOU WIN" : "YOU LOSE";
  };


  const renderChoice = (ShapeNum, status='') => {
    switch (ShapeNum) {
      case 0:
        return <Shape src={rock} classes={`before:[background:var(--Rock-Gradient)] ${status}   `} />;
      case 1:
        return <Shape src={paper} classes={`before:[background:var(--Paper-Gradient)] ${status} `} />;
      case 2:
        return <Shape src={scissors} classes={`before:[background:var(--Scissors-Gradient)] ${status}  `} />;
      default:
        return null;
    }
  };

  const [showComputerChoice, setShowComputerChoice] = useState(false);
  const [showResults, setShowResults] = useState(false);

useEffect(() => {
    if (playerChoice !== null) {
      const timer = setTimeout(() => {
        setShowComputerChoice(true);
      },
         1000);
      return () => clearTimeout(timer);
    }
  }, [playerChoice]);

useEffect(() => {
  if (playerChoice !== null) {
    const timer = setTimeout(() => {
      setShowResults(true); 
    }, 1500);
    return () => clearTimeout(timer);
  }
}, [playerChoice]);



  return (
    <>
      {playerChoice === null ? (
        <div
          className="w-[80%] md:w-1/2  h-[16rem] grid grid-cols-2 place-items-center relative  
          inset-0 bg-[url('/src/assets/images/bg-triangle.svg')] bg-no-repeat bg-center bg-contain"
        >
          <Shape
            src={paper}
            onClick={() => handlePlayerMove(1)}
            classes="before:[background:var(--Paper-Gradient)]   bottom-10 right-10 lg:left-5 xl:left-15"
          />
            <Shape
              src={scissors}
              onClick={() => handlePlayerMove(2)}
              classes="before:[background:var(--Scissors-Gradient)] bottom-10 left-10 lg:-left-5  xl:-left-15"
            />
          <Shape
            src={rock}
            onClick={() => handlePlayerMove(0)}
            classes="before:[background:var(--Rock-Gradient)] col-span-2"
          />
        </div>
      ) : (
        <>
          <div
            className=" h-[300px] w-full bg-cover bg-center bg-no-repeat relative 
                          flex flex-col  gap-10 md:w-[70%] xl:w-1/2 text-white"
          >
            <div className="flex justify-between ">
              <div className="">
                {/* {renderChoice(playerChoice)} */}
                {
                  (
                  calculateWinner() === "YOU WIN" 
                    ? renderChoice(playerChoice,'winner') 
                    : renderChoice(playerChoice)
                )}
                <h1 className="mt-5 z-12 relative">YOU PICKED</h1>
              </div>
              <div>
                {showComputerChoice ? (
                  // renderChoice(computerChoice)
                  (
                  calculateWinner() === "YOU LOSE" 
                    ? renderChoice(computerChoice,'winner') 
                    : renderChoice(computerChoice)
                )
                ) : (
                  <div className="size-[120px] bg-gray-800 rounded-full"></div>
                )}
                <h1 className="mt-5 z-12 relative">HOUSE PICKED</h1>
              </div>
            </div>
            <div className=" flex flex-col items-center gap-2">
              {showResults ? (
                <>
                  <h1 className="text-[2.5rem] font-bold ">
                    {calculateWinner()}
                  </h1>
                  <button
                    className="cursor-pointer bg-white text-Dark-Text px-6 py-2 rounded-[5px]"
                    onClick={() => setPlayerChoice(null)}
                  >
                    PLAY AGAIN
                  </button>
                </>
              ) : (
                <h1></h1>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Body;
