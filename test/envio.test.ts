import { describe, it, expect } from "vitest";
import { calcularEnvio } from "../src/envio";

describe("calcularEnvio", () => {
  it("debe cobrar $5 para una compra de $20", () => {
    expect(calcularEnvio(20)).toBe(5);
  });

  it("debe cobrar $3 para una compra de $70", () => {
    expect(calcularEnvio(70)).toBe(3);
  });

  it("debe ser gratuito ($0) para una compra superior a $100 ($150)", () => {
    expect(calcularEnvio(150)).toBe(0);
  });

  it("debe rechazar valores negativos", () => {
    expect(() => {
      calcularEnvio(-20);
    }).toThrow();
  });
});
