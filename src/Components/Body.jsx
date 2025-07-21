import React, { useEffect, useState } from "react";
import Shape from "./Shape";
import triangle from "/src/assets/images/bg-triangle.svg";
import rock from "/src/assets/images/icon-rock.svg";
import paper from "/src/assets/images/icon-paper.svg";
import scissors from "/src/assets/images/icon-scissors.svg";
// import lizard from '/src/assets/images/icon-lizard.svg'
// import spock from '/src/assets/images/icon-spock.svg'

const Body = () => {
  const SHAPES = {
    0: { name: 'rock', icon: rockIcon, gradient: 'rockGradient' },
    1: { name: 'paper', icon: paperIcon, gradient: 'paperGradient' },
    2: { name: 'scissors', icon: scissorsIcon, gradient: 'scissorsGradient' }
  };

  const Shapes = ["paper", "scissors", "rock"];

  let randomNumber = Math.floor(Math.random() * 3) + 1;
  console.log(randomNumber);

  const [selectedShape, setSelectedShape] = useState(null);

  console.log(selectedShape);

  const renderSelectedShape = () => {
    switch (selectedShape) {
      case "paper":
        return (
          <Shape
            src={paper}
            onClick={() => setSelectedShape("paper")}
            classes={"paperGradient static"}
          />
        );
      case "scissors":
        return (
          <Shape
            src={scissors}
            onClick={() => setSelectedShape("scissors")}
            classes={"scissorsGradient static"}
          />
        );
      case "rock":
        return (
          <Shape
            src={rock}
            onClick={() => setSelectedShape("rock")}
            classes={"rockGradient static"}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {selectedShape === null ? (
        <div
          className="border-2 border-white h-[300px] w-full bg-cover bg-center bg-no-repeat relative 
            bg-[url('/src/assets/images/bg-triangle.svg')] flex flex-col gap-10 md:w-[70%] xl:w-1/2"
        >
          <Shape
            src={paper}
            onClick={() => setSelectedShape("paper")}
            classes={"paperGradient left-0"}
          />
          <Shape
            src={scissors}
            onClick={() => setSelectedShape("scissors")}
            classes={"scissorsGradient right-0"}
          />
          <Shape
            src={rock}
            onClick={() => setSelectedShape("rock")}
            classes={"rockGradient bottom-0 translate-x-[80%]"}
          />
        </div>
      ) : (
        <div
          className="border-2 border-white h-[300px] w-full bg-cover bg-center bg-no-repeat relative 
                          flex justify-between gap-10 md:w-[70%] xl:w-1/2 text-white"
        >
          <div>
            {renderSelectedShape()}
            <h1>YOU PICKED</h1>
          </div>
          <div>
            <Shape src={scissors} classes={"scissorsGradient static"} />
            <h1>HOUSE PICKED</h1>
          </div>
        </div>
      )}
    </>
  );
};

export default Body;
