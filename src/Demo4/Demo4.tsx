import { useViewportSize } from "../hooks/useViewportSize";

export const Demo4 = () => {
  const { height, width } = useViewportSize();

  return (
    <>
      Width: {width}, height: {height}
    </>
  );
};
