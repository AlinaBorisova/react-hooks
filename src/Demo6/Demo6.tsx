import { useToggle } from '../hooks/useToggle';

const buttonStyle = { borderRadius: '10px', padding: '10px 20px', border: '1px solid #666' };

export const Demo6 = () => {
  const [value, toggle] = useToggle(['blue', 'orange', 'cyan', 'teal']);

  return (
    <div style={{ padding: '20px' }}>
      <p style={{ color: value, fontWeight: 'bold', fontSize: '24px' }}>
        Current color: {value}
      </p>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button style={buttonStyle} onClick={() => toggle()}>
          Next Color
        </button>

        <button style={buttonStyle} onClick={() => toggle('cyan')}>
          Set Cyan
        </button>

        <button style={buttonStyle} onClick={() => toggle('teal')}>
          Set Teal
        </button>
      </div>
    </div>
  );
};