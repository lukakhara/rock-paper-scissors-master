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

const Body = ({ setScore }) => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [showComputerChoice, setShowComputerChoice] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showWinner, setShowWinner] = useState(false);

  const handlePlayerMove = (move) => {
    const computerMove = Math.floor(Math.random() * 3);
    setPlayerChoice(move);
    setComputerChoice(computerMove);
    setShowComputerChoice(false);
    setShowResults(false);
    setShowWinner(false);
  };

  // adding interactive for score
  useEffect(() => {
    if (playerChoice !== null && computerChoice !== null) {
      const timer = setTimeout(() => {
        const result = (playerChoice - computerChoice + 3) % 3;
        if (result === 1) setScore((prev) => prev + 1);
        if (result === 2) setScore((prev) => Math.max(0, prev - 1));
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [playerChoice, computerChoice]);

  // calculate winner
  const calculateWinner = () => {
    if (playerChoice === null || computerChoice === null) return null;
    const result = (playerChoice - computerChoice + 3) % 3;
    return result === 0 ? "Tie" : result === 1 ? "YOU WIN" : "YOU LOSE";
  };

  // render players shapes
  const renderChoice = (ShapeNum, status = "") => {
    switch (ShapeNum) {
      case 0:
        return (
          <Shape
            src={rock}
            classes={`before:[background:var(--Rock-Gradient)] ${status}   `}
            playerChoice={playerChoice}
          />
        );
      case 1:
        return (
          <Shape
            src={paper}
            classes={`before:[background:var(--Paper-Gradient)] ${status} `}
            playerChoice={playerChoice}
          />
        );
      case 2:
        return (
          <Shape
            src={scissors}
            classes={`before:[background:var(--Scissors-Gradient)] ${status}  `}
            playerChoice={playerChoice}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (playerChoice !== null) {
      const timers = [
        setTimeout(() => setShowComputerChoice(true), 1000),
        setTimeout(() => {
          setShowResults(true);
          // Add additional delay for winner animation
          setTimeout(() => setShowWinner(true), 500); // 0.5s after results show
        }, 1500),
      ];

      return () => timers.forEach((timer) => clearTimeout(timer));
    }
  }, [playerChoice]);

  return (
    <>
      {playerChoice === null ? (
        <main
          className="w-[70%]   mt-6  h-[16rem] grid grid-cols-2 place-items-center relative  
          inset-0 bg-[url('/src/assets/images/bg-triangle.svg')] bg-no-repeat bg-center bg-contain"
        >
          <Shape
            src={paper}
            onClick={() => handlePlayerMove(1)}
            classes="before:[background:var(--Paper-Gradient)]   bottom-15 right-10 md:left-5 lg:left-10 xl:left-30"
          />
          <Shape
            src={scissors}
            onClick={() => handlePlayerMove(2)}
            classes="before:[background:var(--Scissors-Gradient)] bottom-15 left-10 md:-left-5 lg:-left-10  xl:-left-30"
          />
          <Shape
            src={rock}
            onClick={() => handlePlayerMove(0)}
            classes="before:[background:var(--Rock-Gradient)] col-span-2"
          />
        </main>
      ) : (
        <>
          <main
            className={` h-[25rem]  w-full relative ${
              showResults ? "md:w-[65%]" : "md:w-[40%]"
            }
                          flex flex-col justify-between  xl:gap-2 ml-2 gap-8 md:w-[30%] text-white`}
          >
            <div className="w-full flex justify-between   text-center sm:mx-0">
              {/* player Choice */}
              <div className="flex flex-col gap-10  ">
                {calculateWinner() === "YOU WIN"
                  ? renderChoice(playerChoice, showWinner ? "winner" : "")
                  : renderChoice(playerChoice)}
                <h1 className="pb-8 md:mt-0 z-12 relative  xl:order-1 tracking-widest md:text-[1.5] xl:text-[1.7rem]">
                  YOU PICKED
                </h1>
              </div>
              {/* results  for desktop */}
              <div className="hidden sm:flex flex-col justify-center items-center gap-2 z-15  ">
                {showResults ? (
                  <>
                    <h1 className="text-[2.5rem] xl:text-[3.5rem] font-bold ">
                      {calculateWinner()}
                    </h1>
                    <button
                      className="cursor-pointer bg-white text-Dark-Text px-12 tracking-widest py-2 
                      rounded-[5px] hover:text-hover"
                      onClick={() => setPlayerChoice(null)}
                    >
                      PLAY AGAIN
                    </button>
                  </>
                ) : (
                  <></>
                )}
              </div>
              {/* computer Choice */}
              <div className="text-center flex flex-col gap-10">
                {showComputerChoice ? (
                  // renderChoice(computerChoice)
                  calculateWinner() === "YOU LOSE" ? (
                    renderChoice(computerChoice, showWinner ? "winner" : "")
                  ) : (
                    renderChoice(computerChoice)
                  )
                ) : (
                  <div
                    className={`size-[100px] bg-gray-800 rounded-full md:order-11 ${
                      playerChoice != null ? "xl:size-[200px]" : ""
                    } `}
                  ></div>
                )}
                <h1 className="pb-8 md:mt-0 z-12 relative  xl:order-1 tracking-widest md:text-[1.5] xl:text-[1.7rem]">
                  HOUSE PICKED
                </h1>
              </div>
            </div>
            <div className="sm:hidden flex flex-col items-center gap-2 z-12">
              {/* results for mobile */}
              {showResults ? (
                <>
                  <h1 className="text-[2.5rem] font-bold ">
                    {calculateWinner()}
                  </h1>
                  <button
                    className="cursor-pointer bg-white text-Dark-Text px-10 tracking-widest py-2 rounded-[5px]"
                    onClick={() => setPlayerChoice(null)}
                  >
                    PLAY AGAIN
                  </button>
                </>
              ) : (
                <h1></h1>
              )}
            </div>
          </main>
        </>
      )}
    </>
  );
};

export default Body;
