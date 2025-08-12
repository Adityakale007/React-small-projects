export default function ColorSwitch({
  onChangeColor
}) {
  return (
    <button onClick={e => {e.stopPropagation();     //prevents from bubbling up of code
                            onChangeColor();}}>
      Change color
    </button>
  );
}

