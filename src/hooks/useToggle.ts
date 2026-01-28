import { useCallback, useReducer } from "react";

type Action<T> = { type: 'TOGGLE', values: T[] } | { type: 'SET'; payload: T, values: T[] };

function reducer<T>(state: { index: number }, action: Action<T>): { index: number } {
  const { values } = action;

  switch (action.type) {
    case 'TOGGLE':
      let next = state.index + 1;
      if (next === values.length) {
        next = 0;
      }
      return { index: next };
    case 'SET':
      const nextIndex = values.indexOf(action.payload);
      return nextIndex !== -1 ? { index: nextIndex } : state;
    default:
      return state;
  }
};

export const useToggle = <T>(initialValue?: T[]) => {
  const actualValues = initialValue ? initialValue : ([true, false] as unknown as T[]);

  const [state, dispatch] = useReducer(reducer, { index: 0 });

  const onToggle = useCallback((value?: T) => {
    if (value !== undefined) {
      dispatch({ type: 'SET', payload: value, values: actualValues });
    } else {
      dispatch({ type: 'TOGGLE', values: actualValues });
    }
  }, [dispatch, actualValues]);

  return [actualValues[state.index], onToggle] as const;
};