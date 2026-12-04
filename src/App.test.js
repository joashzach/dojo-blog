import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders the blog navigation and create route", () => {
  render(
    <MemoryRouter
      initialEntries={["/create"]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("heading", { name: /the dojo blog/i }),
  ).toBeInTheDocument();
  expect(screen.getByText(/blog title/i)).toBeInTheDocument();
});
