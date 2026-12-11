import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import { makeStore } from "../lib/store";

export function renderWithProviders(
  ui,
  { store = makeStore(), ...options } = {}
) {
  function Wrapper({ children }) {
    return <Provider store={store}>{children}</Provider>;
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}
