import { ListaNumerica } from './ListaNumerica';


describe("Testes de Partição de Equivalência e Valor Limite", () => {
    let listaObj: ListaNumerica;

    beforeEach(() => {
        listaObj = new ListaNumerica();
    });

    describe("Quantidade de valores de entrada (Limite 4 a 10)", () => {
        test("Deve aceitar o limite mínimo de 4 elementos", () => {
            listaObj.setLista([10000, 10000, 10000, 10000]);
            expect(listaObj.validarQuantidade()).toBe(true);
        });

        test("Deve aceitar o limite máximo de 10 elementos", () => {
            const dezElementos = Array(10).fill(10000);
            listaObj.setLista(dezElementos);
            expect(listaObj.validarQuantidade()).toBe(true);
        });

        test("Deve rejeitar 3 elementos (Menor que 4)", () => {
            listaObj.setLista([10000, 10000, 10000]);
            expect(listaObj.validarQuantidade()).toBe(false);
        });

        test("Deve rejeitar 11 elementos (Maior que 10)", () => {
            const onzeElementos = Array(11).fill(10000);
            listaObj.setLista(onzeElementos);
            expect(listaObj.validarQuantidade()).toBe(false);
        });
    });

    describe("Valores de entrada (Limite 10.000 a 99.999)", () => {
        test("Deve aceitar o valor limite mínimo de 10.000", () => {
            listaObj.setLista([10000, 15000, 20000, 25000]);
            expect(listaObj.validarValoresLimite()).toBe(true);
        });

        test("Deve aceitar o valor limite máximo de 99.999", () => {
            listaObj.setLista([99999, 50000, 40000, 30000]);
            expect(listaObj.validarValoresLimite()).toBe(true);
        });

        test("Deve rejeitar valor 9.999 (Menor que 10.000)", () => {
            listaObj.setLista([9999, 10000, 10000, 10000]);
            expect(listaObj.validarValoresLimite()).toBe(false);
        });

        test("Deve rejeitar valor 100.000 (Maior que 99.999)", () => {
            listaObj.setLista([100000, 50000, 50000, 50000]);
            expect(listaObj.validarValoresLimite()).toBe(false);
        });
    });
    
});