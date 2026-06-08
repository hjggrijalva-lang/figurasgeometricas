import { Figura } from './Figura';
import { Cuadrado } from './Cuadrado';
import { Circulo } from './Circulo';
import { TrianguloEquilatero } from './Triangulo';

// 1. Creamos las 3 figuras con sus datos (Instanciación)
const cuadrado = new Cuadrado(5);
const circulo = new Circulo(3);
const triangulo = new TrianguloEquilatero(6, 5.2);

// 2. Metemos las 3 figuras dentro de una lista común
const misFiguras: Figura[] = [cuadrado, circulo, triangulo];

// 3. Imprimimos los resultados en la consola
console.log("=====================================");
console.log("   CÁLCULO DE LAS 3 FIGURAS          ");
console.log("=====================================\n");

misFiguras.forEach((figura) => {
    console.log(`🔷 Figura: ${figura.constructor.name}`);
    console.log(`   • Área:      ${figura.calcularArea().toFixed(2)}`);
    console.log(`   • Perímetro: ${figura.calcularPerimetro().toFixed(2)}`);
    console.log("-------------------------------------");
});