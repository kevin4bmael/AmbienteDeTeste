export class ListaNumerica {
    private lista: number[] = [];

    public setLista(novaLista: number[]): void {
        this.lista = novaLista;
    }

    public getLista(): number[] {
        return this.lista;
    }
    
    public validarQuantidade(): boolean {
        const qtd = this.lista.length;
        return qtd >= 4 && qtd <= 10;
    }

    public validarValoresLimite(): boolean {
        if (this.lista.length === 0) return false;
        return this.lista.every(num => num >= 10000 && num <= 99999);
    }
}