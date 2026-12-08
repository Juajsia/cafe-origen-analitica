import { ventasPorCiudad } from "./analitica.js";
import { generarVentas } from "./generador.js";

const valorVenta = (venta) => venta.cantidad * venta.precio;
const normalizar = (texto) => texto.trim().toLowerCase();



function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = normalizar(ciudad);

    return ventas
        .map((venta) => ({
            ...venta,
            ciudad: normalizar(venta.ciudad),
        }))
        .filter((venta) => venta.ciudad === ciudadNormalizada)
        .map((venta) => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}

const ventas = generarVentas(10000)

console.log(ventasPorCiudad(ventas, 'medellín'))
console.log(totalCiudadCadena(ventas, 'medellín'))

