import "./App.css";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { useEffect, useState } from "react";
import rulesImage from "/src/assets/images/image-rules.svg";
import closeIcon from "/src/assets/images/icon-close.svg";

function App() {
  const [RulesShowed, setRulesShowed] = useState(false);
  const [score, setScore] = useState(0);

  const useWindowWidth = () => {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
      const handleResize = () => setWidth(window.innerWidth);

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    return width;
  };

  const windowWidth = useWindowWidth();

  return (
    <>
      {/* mobile size rules  */}
      {windowWidth < 768 && RulesShowed ? (
        <div className="min-h-screen w-full bg-white flex  flex-col items-center justify-around">
          <h1 className="text-[2rem]  font-bold text-Dark-Text">RULES</h1>
          <img src={rulesImage} alt="rules image" />
          <button>
            <img
              src={closeIcon}
              alt="close icon"
              className=" cursor-pointer hover:brightness-0 "
              onClick={() => setRulesShowed(false)}
            />
          </button>
        </div>
      ) : (
        <div className="min-h-screen  background barlow-semibold">
          <div className="w-[90%]  min-h-[inherit]  m-auto flex flex-col justify-around  items-center ">
            <Header score={score} />
            <Body setScore={setScore} />
            <button
              className="rounded-[5px] px-10 border-white 
                          text-white border-1  barlow-semibold font-light py-2 flexCenter
                            tracking-widest cursor-pointer hover:opacity-80 xl:self-end "
              onClick={() => setRulesShowed(true)}
            >
              RULES
            </button>
          </div>
          {RulesShowed && (
            <div
              className=" hidden  md:flex absolute z-20 size-[400px] top-40 right-[50%] translate-x-[50%] 
            bg-white   flex-col items-center justify-around rounded-[5px]"
            >
              <div className="flex justify-between w-full px-8">
                <h1 className="text-[2rem] barlow-bold text-Dark-Text pb-4">
                  RULES
                </h1>
                <button>
                  <img
                    src={closeIcon}
                    alt="close icon"
                    className="cursor-pointer hover:brightness-0"
                    onClick={() => setRulesShowed(false)}
                  />
                </button>
              </div>

              <img src={rulesImage} className="w-[80%]" alt="rules image" />
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default App;
