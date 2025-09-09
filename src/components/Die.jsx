import "../assets/cssStyle/die.css";

export default function Die({ handleToggle, isHeld, num }) {
  return (
    <button
      className="dice"
      style={{ background: isHeld ? "green" : "" }}
      onClick={handleToggle}
      aria-pressed={`Not held ${isHeld}`}
      aria-label={`This is the value ${num} and it's ${isHeld}`}
    >
      {num}
    </button>
  );
}
{
  /*   <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button>
      <button className="dice">{diceValue}</button> */
}
