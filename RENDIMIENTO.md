# RENDIMIENTO

## Alcance y criterio

En este documento, `n` representa la cantidad de ventas, `d` la cantidad de ciudades distintas, `p` la cantidad de productos distintos y `m` la longitud del texto que se normaliza.

Los tiempos marcados como **aproximados** no se midieron directamente: son estimaciones orientativas para Node.js y pueden variar según el equipo, la versión de Node.js y los datos generados. Para las funciones lineales, la proyección de 1.000.000 de ventas supone que tardan aproximadamente 100 veces más que con 10.000 ventas. Para `clientesRecurrentes`, la proyección usa crecimiento cuadrático.

## Funciones del motor

| Función                | Qué hace                                                                  | Complejidad temporal | Complejidad espacial | Justificación                                                                                                         |                             Operaciones o tiempo con 10.000 ventas |
| ---------------------- | ------------------------------------------------------------------------- | -------------------: | -------------------: | --------------------------------------------------------------------------------------------------------------------- | -----------------------------------------------------------------: |
| `valorVenta`           | Calcula cantidad por precio.                                              |                 O(1) |                 O(1) | Realiza una cantidad constante de cálculos.                                                                           |                               Menos de 1 ms por llamada, estimado. |
| `normalizar`           | Quita espacios de los extremos y convierte el texto a minúsculas.         |                 O(m) |                 O(m) | El trabajo depende de la longitud del texto. Si las ciudades tienen longitud acotada, es O(1) respecto a `n`.         |                               Menos de 1 ms por llamada, estimado. |
| `totalVendido`         | Suma el valor de todas las ventas.                                        |                 O(n) |                 O(1) | Recorre las ventas una vez y mantiene un acumulador.                                                                  |                    10.000 operaciones instrumentadas; aprox. 1 ms. |
| `ventaMayor`           | Busca la venta de mayor valor.                                            |                 O(n) |                 O(1) | Recorre las ventas y conserva una referencia a la mayor.                                                              |                    20.000 operaciones instrumentadas; aprox. 1 ms. |
| `ventasPorCiudad`      | Suma las ventas de una ciudad con un ciclo.                               |                 O(n) |                 O(1) | Revisa cada venta y mantiene un acumulador.                                                                           |                                                       Aprox. 1 ms. |
| `unidadesVendidas`     | Suma las unidades de todas las ventas.                                    |                 O(n) |                 O(1) | Recorre las ventas una vez y mantiene un acumulador.                                                                  |                                                       Aprox. 1 ms. |
| `ticketPromedio`       | Calcula el promedio de las ventas válidas.                                |                 O(n) |                 O(1) | Hace recorridos lineales y usa variables escalares. Los recorridos consecutivos siguen siendo O(n).                   |                                                       Aprox. 2 ms. |
| `totalVendidoM`        | Suma el valor de las ventas con `reduce`.                                 |                 O(n) |                 O(1) | `reduce` recorre las ventas y acumula un número.                                                                      |                                                       Aprox. 1 ms. |
| `unidadesVendidasM`    | Suma las unidades con `reduce`.                                           |                 O(n) |                 O(1) | `reduce` recorre las ventas y acumula un número.                                                                      |                                                       Aprox. 1 ms. |
| `ventasPorCiudadM`     | Filtra las ventas de una ciudad y suma sus valores.                       |                 O(n) |                 O(n) | `filter` recorre las ventas y crea un arreglo que puede contener hasta `n` elementos.                                 |                                                       Aprox. 2 ms. |
| `ventaMayorM`          | Busca la venta de mayor valor con `reduce`.                               |                 O(n) |                 O(1) | Mantiene la referencia a la venta mayor; no crea otro arreglo.                                                        |                                                       Aprox. 1 ms. |
| `ticketPromedioM`      | Calcula el promedio usando `reduce` y `filter`.                           |                 O(n) |                 O(n) | `filter` crea un arreglo de ventas válidas que puede contener hasta `n` elementos.                                    |                                                       Aprox. 2 ms. |
| `totalPorCiudad`       | Acumula el valor total por ciudad en un objeto.                           |                 O(n) | O(d), peor caso O(n) | Recorre las ventas y almacena una entrada por ciudad distinta.                                                        |                    20.000 operaciones instrumentadas; aprox. 2 ms. |
| `unidadesPorProducto`  | Acumula las unidades por producto.                                        |                 O(n) | O(p), peor caso O(n) | Recorre las ventas y almacena una entrada por producto distinto.                                                      |                                                       Aprox. 2 ms. |
| `topProductosPorValor` | Calcula totales por producto, los ordena y devuelve los primeros `k`.     |       O(n + p log p) |                 O(p) | Acumula los totales y crea estructuras para ordenar los productos.                                                    |                        Aprox. 3 ms con la lista fija de productos. |
| `ventasDelDia`         | Devuelve las ventas de una fecha.                                         |                 O(n) |                 O(n) | `filter` revisa las ventas y crea un arreglo de resultados.                                                           |                                                       Aprox. 1 ms. |
| `primeraVenta`         | Devuelve la primera venta.                                                |                 O(1) |                 O(1) | Accede directamente a `ventas[0]`.                                                                                    |                          1 operación instrumentada; menos de 1 ms. |
| `clientesRecurrentes`  | Busca clientes que aparecen en más de una venta.                          |                O(n²) |                 O(n) | Compara pares de ventas y mantiene una lista de clientes recurrentes. `includes` añade búsquedas dentro de esa lista. | Aprox. 317 ms, estimado a partir de la medición con 16.000 ventas. |
| `totalCiudadCadena`    | Normaliza ciudades, filtra las coincidencias, calcula valores y los suma. |                 O(n) |                 O(n) | Usa `map`, `filter`, `map` y `reduce`; crea arreglos intermedios proporcionales a los datos.                          |                                                       Aprox. 4 ms. |

### Mediciones de `clientesRecurrentes`

Estos son los tiempos que se obtuvieron al ejecutar la función:

| Ventas | Tiempo medido |
| -----: | ------------: |
|  1.000 |      5,363 ms |
|  2.000 |     11,368 ms |
|  4.000 |     40,759 ms |
|  8.000 |    185,871 ms |
| 16.000 |    812,182 ms |

El tiempo aproximado para 10.000 ventas se estima con la medición de 16.000, suponiendo crecimiento cuadrático:

`812,182 ms × (10.000 / 16.000)² ≈ 317 ms`

## Proyección

Para las funciones O(n), la proyección de 10.000 a 1.000.000 de ventas multiplica el tiempo por aproximadamente 100. Para `clientesRecurrentes`, se usa la medición de 16.000 ventas y se supone crecimiento cuadrático.

| Función o grupo        | Complejidad temporal |      Tiempo estimado con 1.000.000 de ventas |
| ---------------------- | -------------------: | -------------------------------------------: |
| `totalVendido`         |                 O(n) |                                Aprox. 100 ms |
| `ventaMayor`           |                 O(n) |                                Aprox. 100 ms |
| `ventasPorCiudad`      |                 O(n) |                                Aprox. 100 ms |
| `unidadesVendidas`     |                 O(n) |                                Aprox. 100 ms |
| `ticketPromedio`       |                 O(n) |                                Aprox. 200 ms |
| `totalVendidoM`        |                 O(n) |                                Aprox. 100 ms |
| `unidadesVendidasM`    |                 O(n) |                                Aprox. 100 ms |
| `ventasPorCiudadM`     |                 O(n) |                                Aprox. 200 ms |
| `ventaMayorM`          |                 O(n) |                                Aprox. 100 ms |
| `ticketPromedioM`      |                 O(n) |                                Aprox. 200 ms |
| `totalPorCiudad`       |                 O(n) |                                Aprox. 200 ms |
| `unidadesPorProducto`  |                 O(n) |                                Aprox. 200 ms |
| `topProductosPorValor` |       O(n + p log p) | Aprox. 300 ms con la lista fija de productos |
| `ventasDelDia`         |                 O(n) |                                Aprox. 100 ms |
| `primeraVenta`         |                 O(1) |                                Menos de 1 ms |
| `totalCiudadCadena`    |                 O(n) |                                Aprox. 400 ms |
| `clientesRecurrentes`  |                O(n²) |                          Aprox. 52,9 minutos |

La proyección de `clientesRecurrentes` se calcula así:

`812,182 ms × (1.000.000 / 16.000)² ≈ 3.172.586 ms ≈ 52,9 minutos`

Estas cifras son aproximaciones, no garantías. Los tiempos proyectados para funciones que no se midieron directamente con 10.000 ventas se deben validar ejecutando el programa en el entorno donde se usará.

## Riesgos

Ordenadas de mayor a menor riesgo de lentitud al crecer los datos:

1. **`clientesRecurrentes` — riesgo muy alto.** Compara pares de ventas, por lo que su tiempo crece aproximadamente con el cuadrado de la cantidad de ventas. La medición pasó de 5,363 ms con 1.000 ventas a 812,182 ms con 16.000.
2. **`topProductosPorValor` — riesgo alto si aumenta la cantidad de productos distintos.** Recorre las ventas para acumular los totales y luego ordena los productos. El ordenamiento depende de `p`, la cantidad de productos distintos.
3. **Funciones lineales que crean arreglos — riesgo medio.** `ventasPorCiudadM`, `ticketPromedioM`, `ventasDelDia` y `totalCiudadCadena` usan O(n) de tiempo, pero pueden crear arreglos adicionales proporcionales a los datos.
4. **Funciones lineales que acumulan resultados — riesgo bajo a medio.** Las funciones de totales recorren las ventas una vez. `totalPorCiudad` y `unidadesPorProducto` también almacenan una entrada por ciudad o producto distinto.
5. **`primeraVenta` — riesgo bajo.** Accede directamente al primer elemento, así que su tiempo no depende del tamaño del arreglo.

El criterio del orden es cuánto aumenta el tiempo de ejecución cuando crece la cantidad de ventas y cuánta memoria adicional utiliza cada función.

## Plan de optimización

La función de mayor riesgo es `clientesRecurrentes`. Los bucles comparan pares de ventas y vuelven a revisar clientes. Además, `recurrentes.includes(...)` busca dentro de la lista de clientes que ya fueron identificados como recurrentes.

La idea de mejora es guardar los clientes vistos en un `Set` y usar otro `Set` para registrar cuáles ya se identificaron como recurrentes. Así se podría comprobar si un cliente ya apareció sin compararlo contra todas las ventas anteriores. Esto evitaría repetir búsquedas y reduciría el tiempo esperado de O(n²) a O(n), a cambio de utilizar memoria adicional proporcional a la cantidad de clientes distintos.
