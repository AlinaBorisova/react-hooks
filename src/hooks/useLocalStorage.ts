import { useEffect, useState } from "react";

type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;

type UseLocalStorage = (key: string) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  },
];

export const useLocalStorage: UseLocalStorage = (key) => {
  const [value, setValue] = useState<LocalStorageReturnValue>(() => {
    const item = localStorage.getItem(key);
    return item ?? null;
  });

  const setItem = (value: LocalStorageSetValue) => {
    localStorage.setItem(key, value);
    setValue(value);
  };

  const removeItem = () => {
    localStorage.removeItem(key);
    setValue(null);
  };

  useEffect(() => {
    const item = localStorage.getItem(key);
    setValue(item ?? null);
  }, [key]);

  return [value, { setItem, removeItem }];
};