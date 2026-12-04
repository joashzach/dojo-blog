import { act, renderHook, waitFor } from "@testing-library/react";
import useFetch from "./useFetch";

const originalFetch = global.fetch;

afterEach(() => {
  if (originalFetch) {
    global.fetch = originalFetch;
  } else {
    delete global.fetch;
  }
  jest.useRealTimers();
});

test("aborts the previous request and resets state when the URL changes", async () => {
  const signals = [];
  global.fetch = jest.fn((url, { signal }) => {
    signals.push(signal);
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(url),
    });
  });

  const { result, rerender, unmount } = renderHook(
    ({ url }) => useFetch(url),
    { initialProps: { url: "/first" } },
  );

  await waitFor(() => expect(result.current.data).toBe("/first"), {
    timeout: 3000,
  });
  rerender({ url: "/second" });

  expect(signals[0].aborted).toBe(true);
  expect(result.current).toEqual({
    data: null,
    isPending: true,
    error: null,
  });
  unmount();
});

test("aborts an in-flight request when unmounted", () => {
  jest.useFakeTimers();
  const signals = [];
  global.fetch = jest.fn(
    (_url, { signal }) =>
      new Promise(() => {
        signals.push(signal);
      }),
  );

  const { unmount } = renderHook(() => useFetch("/resource"));
  act(() => {
    jest.advanceTimersByTime(1000);
  });
  unmount();

  expect(signals[0].aborted).toBe(true);
});

test("clears the delayed request when unmounted", () => {
  jest.useFakeTimers();
  global.fetch = jest.fn();

  const { unmount } = renderHook(() => useFetch("/resource"));
  unmount();
  act(() => {
    jest.advanceTimersByTime(1000);
  });

  expect(global.fetch).not.toHaveBeenCalled();
});
