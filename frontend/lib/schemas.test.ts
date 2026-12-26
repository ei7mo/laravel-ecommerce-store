import { loginSchema, registerSchema } from "./schemas";

describe("loginSchema", () => {
  it("accepts valid input", () => {
    const result = loginSchema.safeParse({ email: "a@b.com", password: "x" });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = loginSchema.safeParse({ email: "nope", password: "x" });
    expect(result.success).toBe(false);
  });

  it("rejects an empty password", () => {
    const result = loginSchema.safeParse({ email: "a@b.com", password: "" });
    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  const valid = {
    name: "Mohammad",
    email: "mo@example.com",
    password: "password123",
    password_confirmation: "password123",
  };

  it("accepts valid input", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a short name", () => {
    expect(registerSchema.safeParse({ ...valid, name: "M" }).success).toBe(
      false,
    );
  });

  it("rejects short passwords", () => {
    const result = registerSchema.safeParse({
      ...valid,
      password: "short",
      password_confirmation: "short",
    });
    expect(result.success).toBe(false);
  });

  it("reports mismatched passwords on the confirmation field", () => {
    const result = registerSchema.safeParse({
      ...valid,
      password_confirmation: "different",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(["password_confirmation"]);
    }
  });
});
