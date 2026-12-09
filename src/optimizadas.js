import { clientesRecurrentes } from "./recurrentes.js";
import { generarVentas } from "./generador.js";
import { ventas } from "./datos.js";

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const v of ventas) {
        if (vistos.has(v.cliente)) recurrentes.add(v.cliente);
        else vistos.add(v.cliente);
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const v of ventas) {
        compras.set(v.cliente, (compras.get(v.cliente) || 0) + 1);
    }

    return compras;
}

console.log(clientesRecurrentes(ventas))
console.log(clientesRecurrentesSet(ventas))
console.log(comprasPorCliente(ventas))

console.log('clientesRecurrentes')
for (const n of [1000, 5000, 10000]) {
    const ventasN = generarVentas(n)
    console.time(`n = ${n}`)
    clientesRecurrentes(ventasN)
    console.timeEnd(`n = ${n}`)
}

console.log('clientesRecurrentesSet')
for (const n of [1000, 5000, 10000, 100000]) {
    const ventasN = generarVentas(n)
    console.time(`n = ${n}`)
    clientesRecurrentesSet(ventasN)
    console.timeEnd(`n = ${n}`)
}

console.log('comprasPorCliente')
for (const n of [1000, 5000, 10000, 100000]) {
    const ventasN = generarVentas(n)
    console.time(`n = ${n}`)
    comprasPorCliente(ventasN)
    console.timeEnd(`n = ${n}`)
}