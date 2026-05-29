"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calculadora_1 = require("./calculadora");
describe("classe Matematica", () => {
    let calc = new calculadora_1.Calculadora();
    test("Somar dois números", () => {
        expect(calc.soma(10, 2)).toBe(12);
    });
});
//# sourceMappingURL=index.spec.js.map