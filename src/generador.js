const productos = [
    { nombre: "Origen Huila 500 g", precio: 42000 },
    { nombre: "Origen Nariño 250 g", precio: 26000 },
    { nombre: "Origen Sierra 500 g", precio: 45000 },
    { nombre: "Prensa francesa", precio: 95000 },
    { nombre: "Molino manual", precio: 120000 },
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

const elegirAlAzar = (lista) =>
    lista[Math.floor(Math.random() * lista.length)];

export function generarVentas(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("n debe ser un entero mayor o igual a 0");
    }

    const cantidadClientes = Math.ceil(n / 3);
    const clientes = Array.from(
        { length: cantidadClientes },
        (_, i) => `C${String(i + 1).padStart(2, "0")}`
    );

    return Array.from({ length: n }, (_, i) => {
        const producto = elegirAlAzar(productos);
        const fecha = new Date(Date.UTC(2026, 8, 1 + Math.floor(i / 2)))
            .toISOString()
            .slice(0, 10);

        return {
            id: i + 1,
            fecha,
            cliente: elegirAlAzar(clientes),
            producto: producto.nombre,
            ciudad: elegirAlAzar(ciudades),
            cantidad: Math.floor(Math.random() * 5) + 1,
            precio: producto.precio,
        };
    });
}
