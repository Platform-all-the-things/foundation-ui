import "@testing-library/jest-dom/vitest";

// Prevent noisy jsdom stderr warning when axe-core checks icon ligatures on canvas.
HTMLCanvasElement.prototype.getContext = () => null;
