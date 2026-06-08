import { Figura } from './Figura';

export class TrianguloEquilatero implements Figura {
    constructor(private lado: number, private altura: number) {}

    calcularArea(): number {
        return (this.lado * this.altura) / 2;
    }

    calcularPerimetro(): number {
        return this.lado * 3;
    }
}