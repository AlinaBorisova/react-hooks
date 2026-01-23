import { useHover } from '../hooks/useHover';

export function Demo3() {
  const { hovered, ref } = useHover();

  return (
    <div
      ref={ref}
      style={{ padding: '10px', border: '1px solid #666', borderRadius: '15px' }}
    >
      {hovered ? 'На меня навели мышку' : 'Наведи мышкой на меня'}
    </div>
  );
}