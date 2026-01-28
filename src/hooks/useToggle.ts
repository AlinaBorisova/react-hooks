import { useState } from "react";

export const useToggle = (initialValue: boolean) => {
  const [value, setValue] = useState(initialValue);

  const onToggle = (value?: boolean) => {
    setValue(prev => typeof value === 'boolean' ? value : !prev);
  };

  return [
    value,
    onToggle,
  ] as const;
};