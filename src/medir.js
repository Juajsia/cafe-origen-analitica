import { generarVentas } from "./generador.js";
import {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta,
} from "./instrumentadas.js";

const tamaños = [100, 1_000, 10_000, 100_000];
const resultados = [];

for (const n of tamaños) {
    const ventas = generarVentas(n);

    const medir = (funcion) => {
        const contador = { ops: 0 };
        funcion(ventas, contador);
        return contador.ops;
    };

    resultados.push({
        n,
        totalVendido: medir(totalVendido),
        ventaMayor: medir(ventaMayor),
        totalPorCiudad: medir(totalPorCiudad),
        primeraVenta: medir(primeraVenta),
    });
}

console.table(resultados);
