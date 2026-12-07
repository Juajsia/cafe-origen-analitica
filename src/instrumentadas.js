const valorVenta = (venta) => venta.cantidad * venta.precio;
const normalizar = (texto) => texto.trim().toLowerCase();

function totalVendido(ventas, contador) {
    let total = 0;

    for (const v of ventas) {
        contador.ops++; // visita de un elemento
        total += valorVenta(v);
    }

    return total;
}

function ventaMayor(ventas, contador) {
    if (ventas.length === 0) return null;

    let mayor = ventas[0];

    for (const v of ventas) {
        contador.ops++; // visita de un elemento
        contador.ops++; // comparación de valores

        if (valorVenta(v) > valorVenta(mayor)) {
            mayor = v;
        }
    }

    return mayor;
}

function totalPorCiudad(ventas, contador) {
    const totales = {};

    for (const venta of ventas) {
        contador.ops++; // visita de un elemento
        const ciudad = normalizar(venta.ciudad);

        contador.ops++; // comprobación de si la ciudad ya existe
        if (totales[ciudad] === undefined) {
            totales[ciudad] = 0;
        }

        totales[ciudad] += valorVenta(venta);
    }

    return totales;
}

function primeraVenta(ventas, contador) {
    contador.ops++; // acceso al primer elemento
    return ventas[0] ?? null;
}


export { totalVendido, ventaMayor, totalPorCiudad, primeraVenta }