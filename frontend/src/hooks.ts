import { useDispatch , useSelector, type TypedUseSelectorHook } from "react-redux";

import type { RootState, AppDispatch } from "./store/index";

// Typed dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();

// Typed selector
export const useAppSelector: TypedUseSelectorHook<RootState> =
  useSelector;