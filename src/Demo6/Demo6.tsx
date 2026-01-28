import { useToggle } from '../hooks/useToggle';

const buttonStyle = { borderRadius: '10px', padding: '10px 20px', border: '1px solid #666' };

export const Demo6 = () => {

  const [value, onToggle] = useToggle(false);
  return (
    <div>
      <p>{value.toString()}</p>
      <button
        style={buttonStyle}
        onClick={() => onToggle()}>
        Toggle
      </button>
      <button
        style={buttonStyle}
        onClick={() => onToggle(true)}>
        Set True
      </button>
      <button
        style={buttonStyle}
        onClick={() => onToggle(false)}>
        Set False
      </button>
    </div>
  );
};