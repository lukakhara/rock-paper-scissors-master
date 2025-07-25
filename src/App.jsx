import "./App.css";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { useState } from "react";
import rulesImage from "/src/assets/images/image-rules.svg";
import closeIcon from "/src/assets/images/icon-close.svg";

function App() {
  const [RulesShowed, setRulesShowed] = useState(false);
  const [score,setScore] = useState(0);

  return (
    <>
      {RulesShowed ? (
        <div className="min-h-screen w-full bg-white flex  flex-col items-center justify-around">
          <h1 className="text-[2rem] font-bold text-Dark-Text">RULES</h1>
          <img src={rulesImage} className="w-[80%]" alt="" />
          <button>
            <img src={closeIcon} alt="close icon"
            className="cursor-pointer hover:brightness-0" 
            onClick={() => setRulesShowed(false) }/>
          </button>
        </div>
        
      ) : (
        <div className="min-h-screen  background nunito-sans-normal  ">
          <div className="w-[90%] min-h-[inherit]  m-auto flex flex-col justify-around items-center gap-10">
            <Header score={score}/>
            <Body setScore={setScore}/>
            <button
              className="rounded-[5px] px-10 border-white 
                          text-white border-1  font-light py-2 flexCenter
                            tracking-widest cursor-pointer hover:opacity-80 xl:self-end "
              onClick={() => setRulesShowed(true)}
            >
              RULES
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
