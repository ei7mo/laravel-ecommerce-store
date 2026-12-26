import { formatPrice } from "./format";

describe("formatPrice", () => {
  it("converts cents to dollars", () => {
    expect(formatPrice(1999)).toBe("$19.99");
  });

  it("handles whole dollar amounts", () => {
    expect(formatPrice(500)).toBe("$5.00");
  });

  it("handles zero", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });
});
