const { greet } = require("../src/index");

test("should greet a user", () => {
    expect(greet("Lavida")).toBe("Hello, Lavida!");
});