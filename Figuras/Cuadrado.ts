import { Figura } from './Figura';

export class Cuadrado implements Figura {
    constructor(private lado: number) {}

    calcularArea(): number {
        return this.lado * this.lado;
    }

    calcularPerimetro(): number {
        return this.lado * 4;
    }
}