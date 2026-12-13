import { createContext } from 'react';
import type { Dispatch, SetStateAction } from 'react';

type FullScreenLayoutContextValue = {
  fullScreen: boolean;
  setFullScreen: Dispatch<SetStateAction<boolean>>;
};

const FullScreenLayoutContext =
  createContext<FullScreenLayoutContextValue | null>(null);

export default FullScreenLayoutContext;
