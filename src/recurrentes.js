import { ventas } from "./datos.js";
import { generarVentas } from "./generador.js";

export function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}

// console.log(clientesRecurrentes(ventas))

// for (const n of [1000, 2000, 4000, 8000, 16000]) {
//     const ventasN = generarVentas(n)
//     console.time(`n = ${n}`)
//     clientesRecurrentes(ventasN)
//     console.timeEnd(`n = ${n}`)
// }