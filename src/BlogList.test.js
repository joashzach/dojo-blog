import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import BlogList from "./BlogList";

test("shows a centered empty message without the list title", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <BlogList blogs={[]} title="All blogs!" />
    </MemoryRouter>,
  );

  expect(screen.getByText("No blogs yet.")).toBeInTheDocument();
  expect(
    screen.getByText(/click on “new blog” to create one/i),
  ).toBeInTheDocument();
  expect(screen.queryByText("All blogs!")).not.toBeInTheDocument();
});
