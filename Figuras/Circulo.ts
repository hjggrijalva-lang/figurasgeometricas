import { Figura } from './Figura';

export class Circulo implements Figura {
    constructor(private radio: number) {}

    calcularArea(): number {
        return Math.PI * Math.pow(this.radio, 2);
    }

    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}