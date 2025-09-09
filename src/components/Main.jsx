import { useEffect, useRef, useState } from "react";
import "../assets/cssStyle/main.css";
import Die from "./Die";
import Confetti from "react-confetti";
import useSound from "use-sound";
import Laugh from "../assets/sound/boo-hahahaha-257718.mp3";
import Cheers from "../assets/sound/crowd-cheers.mp3";
import { nanoid } from "nanoid";

export default function MainContent() {
  const [diceValue, setDiceValue] = useState(() => randomNum());
  const [counter, setCounter] = useState(10);
  const focusRef = useRef(null);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  /*  const [gameWon, setGameWon] = useState(false); */

  const allHeld = diceValue.every((die) => die.isHeld);
  const initialValue = diceValue[0].value;
  const sameValue = diceValue.every((die) => die.value === initialValue);
  const gameWonFunc = allHeld && sameValue;

  const lostGame = counter === 0;
  console.log(lostGame);

  const [handleCheers] = useSound(Cheers);
  useEffect(() => {
    if (gameWonFunc) {
      handleCheers();
      focusRef.current.focus();
    }
  }, [gameWonFunc]);

  useEffect(() => {
    function changeSize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", changeSize);

    return () => window.removeEventListener("resize", changeSize);
  }, []);

  function refreshState() {
    setCounter(11);
    handleRoll();
    setDiceValue((prev) => prev.map((die) => ({ ...die, isHeld: false })));
    if (gameLost) {
      setDiceValue(randomNum());
    } else if (gameWonFunc) {
      setDiceValue(randomNum());
    }
  }
  function randomNum() {
    const count = 6;
    const storeArray = [];
    for (let i = 1; i <= 10; i++) {
      const newArray = {
        value: Math.ceil(Math.random() * count),
        isHeld: false,
        id: nanoid(),
      };
      storeArray.push(newArray);
    }
    return storeArray;
  }

  function handleToggle(id) {
    setDiceValue((prev) =>
      prev.map((die) => (die.id === id ? { ...die, isHeld: !die.isHeld } : die))
    );
  }
  const getNum = diceValue.map((num) => {
    return (
      <Die
        key={num.id}
        num={num.value}
        isHeld={num.isHeld}
        handleToggle={() => handleToggle(num.id)}
      />
    );
  });

  // Create a function to determine game lost

  const handleRoll = () => {
    const count = 6;
    setDiceValue((prev) =>
      prev.map((die) =>
        die.isHeld
          ? die
          : { ...die, value: Math.ceil(Math.random() * count), id: nanoid() }
      )
    );
    gameLost();

    if (gameWonFunc) {
      setDiceValue(randomNum());
    }
  };
  //*  Play mocking sound when you lose*/

  const [handlePlay] = useSound(Laugh);

  function gameLost() {
    setCounter((prev) => {
      if (prev > 1) {
        return prev - 1;
      } else {
        console.log("You Lost");
        handlePlay();
        return 0;
      }
    });
  }
  return (
    <main className="mainContent">
      <h2 className="header">Tenzies 🎲</h2>
      <div className="counter">
        {" "}
        {lostGame
          ? "You Lost"
          : `You have ${counter} ${counter === 1 ? "Move" : "Moves"}`}
      </div>
      <p className="gameInstructions">
        Roll until all dice are the same. Click each die to freeze it all at its
        current value between rolls
      </p>
      <div className="gridContent">{getNum}</div>

      {gameWonFunc && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          style={{ position: "absolute", top: 0, left: 0, zIndex: 999 }}
          numberOfPieces={50}
        />
      )}
      <div aria-live="polite" className="sr-only">
        {gameWonFunc && (
          <p>Congratulations! You won! Press "New Game" to start again</p>
        )}
      </div>
      <div className="divBtn">
        {lostGame ? (
          <button
            ref={focusRef}
            className="rollBtn"
            onClick={lostGame ? refreshState : gameLost}
          >
            {lostGame ? "Try again" : gameWonFunc}
          </button>
        ) : (
          <button
            ref={focusRef}
            className="rollBtn"
            onClick={gameWonFunc ? refreshState : handleRoll}
          >
            {gameWonFunc ? "New Game" : "Roll"}
          </button>
        )}
      </div>
      {/* {gameWon && (
        <div>
          <p>You Won the game!!!</p>
          <button onClick={() => console.log("refreshed")}>
            Click to refresh
          </button>
        </div>
      )} */}
    </main>
  );
}
/* function randomNum(array1) {
    const count = 6;
    const storeArray = [];
    for (let i = 1; i <= array1; i++) {
      const newArray = {
        value: Math.ceil(Math.random() * count),
        isHeld: false,
      };
      console.log(newArray);

      storeArray.push(newArray);
    }
    return storeArray;
  } */
/*   useEffect(() => {
    const allHeld = diceValue.every((die) => die.isHeld);
    const initialValue = diceValue[0].value;
    const sameValue = diceValue.every((die) => die.value === initialValue);

    if (allHeld && sameValue) {
      setGameWon((prev) => !prev);
    }
  }, [diceValue]); */
