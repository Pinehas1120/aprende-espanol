import { OptionButton } from "../../../components/OptionButton.jsx";

const MARKERS = ["A", "B", "C", "D"];

function getOptionStatus(option, result) {
  if (!result) return undefined;
  if (option.isCorrect) return "correct";
  return option === result.option ? "wrong" : undefined;
}

export function ChoiceAnswer({ options, result, onAnswer }) {
  return (
    <div className="options" lang="es">
      {options.map((option, index) => (
        <OptionButton
          key={option.text}
          marker={MARKERS[index]}
          disabled={Boolean(result)}
          status={getOptionStatus(option, result)}
          onClick={() => onAnswer(option)}
        >
          {option.text}
        </OptionButton>
      ))}
    </div>
  );
}
