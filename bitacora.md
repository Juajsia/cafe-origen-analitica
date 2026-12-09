### Bitacora Cafe Origen algoritmia

## 1. Datos y Exploración

### Problemas Encontrados

| problema                                                     | Desición                          |
| ------------------------------------------------------------ | --------------------------------- |
| ventas con cantidad 0                                        | deben no tomarse ne cuenta        |
| nombres de ciudades con diferencias en mayusculas y espacios | normalizar al momento de comparar |
| clientes repetidos                                           | se toman como ventas válidas      |

### Diccionario de Datos

| Propiedad  | Tipo                                   | Significado                                                                                         |
| ---------- | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`       | Entero                                 | Identificador único del registro.                                                                   |
| `fecha`    | Cadena de texto (formato `AAAA-MM-DD`) | Fecha del registro o de la transacción.                                                             |
| `cliente`  | Cadena de texto                        | Código que identifica al cliente.                                                                   |
| `producto` | Cadena de texto                        | Nombre y presentación del producto.                                                                 |
| `ciudad`   | Cadena de texto                        | Ciudad asociada al registro o al cliente.                                                           |
| `cantidad` | Entero                                 | Número de unidades del producto.                                                                    |
| `precio`   | Número entero                          | Precio registrado, probablemente en pesos colombianos; la moneda no está especificada en el objeto. |

## 2. Prueba de escritorio

### Función `totalVendido`

| Paso | Iteración | Registro (`v`)                | Operación `valorVenta(v)` | Estado de `total` |
| ---: | :-------: | :---------------------------- | :------------------------ | ----------------: |
|    1 |  Inicio   | -                             | Inicializar `total = 0`   |                 0 |
|    2 |   id 1    | cantidad = 2, precio = 42000  | `2 * 42000 = 84000`       |             84000 |
|    3 |   id 2    | cantidad = 1, precio = 26000  | `1 * 26000 = 26000`       |            110000 |
|    4 |   id 3    | cantidad = 1, precio = 95000  | `1 * 95000 = 95000`       |            205000 |
|    5 |   id 4    | cantidad = 1, precio = 42000  | `1 * 42000 = 42000`       |            247000 |
|    6 |   id 5    | cantidad = 3, precio = 45000  | `3 * 45000 = 135000`      |            382000 |
|    7 |   id 6    | cantidad = 2, precio = 26000  | `2 * 26000 = 52000`       |            434000 |
|    8 |   id 7    | cantidad = 1, precio = 120000 | `1 * 120000 = 120000`     |            554000 |
|    9 |   id 8    | cantidad = 0, precio = 42000  | `0 * 42000 = 0`           |            554000 |
|   10 |   id 9    | cantidad = 2, precio = 45000  | `2 * 45000 = 90000`       |            644000 |
|   11 |   id 10   | cantidad = 4, precio = 42000  | `4 * 42000 = 168000`      |            812000 |
|   12 |   id 11   | cantidad = 1, precio = 95000  | `1 * 95000 = 95000`       |            907000 |
|   13 |   id 12   | cantidad = 3, precio = 26000  | `3 * 26000 = 78000`       |            985000 |
|   14 | Finalizar | Fin del arreglo               | Retornar `total`          |        **985000** |

### Función `ticketPromedio`

| Paso | Evaluación           | Operación              |    Resultado |
| ---: | :------------------- | :--------------------- | -----------: |
|    1 | Total vendido        | `totalVendido(ventas)` |       985000 |
|    2 | Inicializar contador | `ventasValidas = 0`    |            0 |
|    3 | Recorrer id 1        | `2 > 0` es verdadero   |            1 |
|    4 | Recorrer id 2        | `1 > 0` es verdadero   |            2 |
|    5 | Recorrer id 3        | `1 > 0` es verdadero   |            3 |
|    6 | Recorrer id 4        | `1 > 0` es verdadero   |            4 |
|    7 | Recorrer id 5        | `3 > 0` es verdadero   |            5 |
|    8 | Recorrer id 6        | `2 > 0` es verdadero   |            6 |
|    9 | Recorrer id 7        | `1 > 0` es verdadero   |            7 |
|   10 | Recorrer id 8        | `0 > 0` es falso       |            7 |
|   11 | Recorrer id 9        | `2 > 0` es verdadero   |            8 |
|   12 | Recorrer id 10       | `4 > 0` es verdadero   |            9 |
|   13 | Recorrer id 11       | `1 > 0` es verdadero   |           10 |
|   14 | Recorrer id 12       | `3 > 0` es verdadero   |           11 |
|   15 | Dividir              | `985000 / 11`          | **89545.45** |

## 3 Bitácora de funciones

### `totalVendidoM(ventas)`

- **¿Qué recorro?** Todas las ventas.
- **¿Qué filtro?** Nada; se consideran todas.
- **¿Qué transformo?** Cada venta se convierte en su valor total: `cantidad * precio`.
- **¿Qué acumulo?** El valor total de todas las ventas.
- **¿Cómo agrupo?** No agrupa; devuelve un único total.

### `unidadesVendidasM(ventas)`

- **¿Qué recorro?** Todas las ventas.
- **¿Qué filtro?** Nada; se consideran todas.
- **¿Qué transformo?** De cada venta se toma la cantidad de unidades.
- **¿Qué acumulo?** La suma de las unidades vendidas.
- **¿Cómo agrupo?** No agrupa; devuelve un único total de unidades.

### `ventasPorCiudadM(ventas, ciudad)`

- **¿Qué recorro?** Todas las ventas.
- **¿Qué filtro?** Las ventas cuya ciudad normalizada coincide con la ciudad indicada.
- **¿Qué transformo?** Cada venta que coincide se convierte en su valor total: `cantidad * precio`.
- **¿Qué acumulo?** El valor total vendido en esa ciudad.
- **¿Cómo agrupo?** No agrupa varias ciudades; calcula el total para una ciudad específica.

### `totalPorCiudad(ventas)`

- **¿Qué recorro?** Todas las ventas.
- **¿Qué filtro?** Nada; se consideran todas.
- **¿Qué transformo?** El nombre de cada ciudad se normaliza con `trim()` y `toLowerCase()`. También se calcula el valor de cada venta.
- **¿Qué acumulo?** El valor vendido en cada ciudad.
- **¿Cómo agrupo?** Usa el nombre normalizado de la ciudad como clave del objeto. Así, nombres con diferencias de espacios o mayúsculas se suman en el mismo grupo.

### `unidadesPorProducto(ventas)`

- **¿Qué recorro?** Todas las ventas.
- **¿Qué filtro?** Nada; se consideran todas.
- **¿Qué transformo?** De cada venta se toma el producto y su cantidad.
- **¿Qué acumulo?** La cantidad de unidades vendidas de cada producto.
- **¿Cómo agrupo?** Usa el nombre del producto como clave del objeto y suma las cantidades de las ventas del mismo producto.

### `topProductosPorValor(ventas, k)`

- **¿Qué recorro?** Todas las ventas.
- **¿Qué filtro?** No filtra ventas; al final selecciona los primeros `k` productos con mayor valor total.
- **¿Qué transformo?** Calcula el valor de cada venta y convierte los totales agrupados en objetos con `producto` y `total`.
- **¿Qué acumulo?** El valor total generado por cada producto.
- **¿Cómo agrupo?** Agrupa las ventas por producto, suma su valor y luego ordena los productos de mayor a menor. Usa un arreglo nuevo para ordenar, por lo que no modifica `ventas`.

## 4. Incidencias reportadas por la gerente

### Incidencia 1: Bogotá aparecía dos veces

- **Síntoma:** La misma ciudad aparecía como dos grupos o resultados separados cuando se escribía con mayúsculas, minúsculas o espacios.
- **Entrada que lo produce:** Ventas sintéticas con `ciudad: "Bogotá"` y `ciudad: " bogotá "` o datos agrupados sin normalizar previamente.
- **Hipótesis:** Las claves del objeto agrupador conservaban el texto original y JavaScript las trataba como claves distintas.
- **Prueba realizada:** Se ejecutó `totalPorCiudad` con las dos variantes sintéticas anteriores. La prueba comprobó si quedaba una sola clave.
- **Causa:** La agrupación no utilizaba una representación uniforme para el nombre de la ciudad.
- **Corrección:** `totalPorCiudad` aplica `trim().toLowerCase()` antes de usar la ciudad como clave del acumulador.
- **Demostración actual:** La prueba mostró `ciudadesNormalizadas: OK` y el conjunto sintético produjo una única clave normalizada con el total esperado de COP 3.000.

### Incidencia 2: El ticket promedio daba NaN en un día sin ventas

- **Síntoma:** Al calcular el ticket promedio de una fecha que no tenía registros, el resultado era `NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-10")`, que devuelve un arreglo vacío.
- **Hipótesis:** El cálculo dividía el total vendido entre cero ventas válidas.
- **Prueba realizada:** Se ejecutó `ticketPromedio` y `ticketPromedioM` con el arreglo vacío. También se mostró el resumen de esa fecha en el reporte.
- **Causa:** Ambas funciones calculaban `total / ventasValidas` sin comprobar que `ventasValidas` fuera cero.
- **Corrección:** Ambas implementaciones devuelven `0` cuando no existen ventas válidas; de este modo no realizan una división entre cero.
- **Demostración actual:** Las dos pruebas de ticket promedio sin ventas mostraron `OK`, y el reporte presentó `COP 0` y no `NaN`.

## Predicción de operaciones

Si `n = 10`, y se cuenta una operación por cada elemento visitado y por cada comparación:

| Función          | Operaciones |
| ---------------- | ----------: |
| `totalVendido`   |          10 |
| `ventaMayor`     |          20 |
| `totalPorCiudad` |          20 |
| `primeraVenta`   |           1 |

`primeraVenta` cuenta como 1 si solo accede al primer elemento del arreglo, por ejemplo, `ventas[0]`.

## Resultados de las operaciones de src/medir.js

```
 node .\src\medir.js
┌─────────┬────────┬──────────────┬────────────┬────────────────┬──────────────┐
│ (index) │ n      │ totalVendido │ ventaMayor │ totalPorCiudad │ primeraVenta │
├─────────┼────────┼──────────────┼────────────┼────────────────┼──────────────┤
│ 0       │ 100    │ 100          │ 200        │ 200            │ 1            │
│ 1       │ 1000   │ 1000         │ 2000       │ 2000           │ 1            │
│ 2       │ 10000  │ 10000        │ 20000      │ 20000          │ 1            │
│ 3       │ 100000 │ 100000       │ 200000     │ 200000         │ 1            │
└─────────┴────────┴──────────────┴────────────┴────────────────┴──────────────┘
```

## Comparación y clasificación

Los resultados coinciden con las predicciones: al multiplicar `n` por 10, las operaciones de las funciones que recorren las ventas también se multiplican por 10. `primeraVenta` mantiene el mismo costo.

| Función          |      Operaciones observadas | Clasificación | Justificación                                                                         |
| ---------------- | --------------------------: | ------------- | ------------------------------------------------------------------------------------- |
| `totalVendido`   | 100, 1.000, 10.000, 100.000 | **O(n)**      | Recorre cada venta una vez; suma una operación por visita.                            |
| `ventaMayor`     | 200, 2.000, 20.000, 200.000 | **O(n)**      | Recorre las ventas y cuenta una visita y una comparación por elemento: `2n`.          |
| `totalPorCiudad` | 200, 2.000, 20.000, 200.000 | **O(n)**      | Recorre las ventas una vez y cuenta una visita y una comprobación por elemento: `2n`. |
| `primeraVenta`   |                  1, 1, 1, 1 | **O(1)**      | Accede directamente a `ventas[0]`, sin recorrer el arreglo.                           |

Ninguna de estas funciones es **O(n²)**: no hay un bucle anidado que recorra las ventas repetidamente. En `totalPorCiudad`, las operaciones sobre el objeto de totales se consideran de costo constante promedio; por eso, el recorrido sigue siendo lineal.

## Traza con 5 ventas

Para la traza, uso estos clientes: `C01`, `C02`, `C01`, `C03`, `C02`. La tabla cuenta las comparaciones de clientes (`===`) entre pares de ventas.

| `i` | `j` | Comparación   | Resultado | `recurrentes` después |
| --: | --: | ------------- | --------- | --------------------- |
|   0 |   1 | `C01 === C02` | Falso     | `[]`                  |
|   0 |   2 | `C01 === C01` | Verdadero | `[C01]`               |
|   0 |   3 | `C01 === C03` | Falso     | `[C01]`               |
|   0 |   4 | `C01 === C02` | Falso     | `[C01]`               |
|   1 |   2 | `C02 === C01` | Falso     | `[C01]`               |
|   1 |   3 | `C02 === C03` | Falso     | `[C01]`               |
|   1 |   4 | `C02 === C02` | Verdadero | `[C01, C02]`          |
|   2 |   3 | `C01 === C03` | Falso     | `[C01, C02]`          |
|   2 |   4 | `C01 === C02` | Falso     | `[C01, C02]`          |
|   3 |   4 | `C03 === C02` | Falso     | `[C01, C02]`          |

Con 5 ventas, la comparación `ventas[i].cliente === ventas[j].cliente` se realiza **10 veces**. La llamada a `includes` también puede hacer comparaciones internas cuando los clientes coinciden; esas dependen del contenido de `recurrentes` y no están contadas en la tabla.

## Generalización

Para `n` ventas, los bucles comparan cada par de ventas una vez:

\[
(n-1) + (n-2) + \cdots + 1 = \frac{n(n-1)}{2}
\]

su crecimiento es **O(n²)**.

## Medición del tiempo de ejecución

Medí el tiempo de `clientesRecurrentes` con distintos tamaños de arreglo usando `console.time` y `console.timeEnd`.

|      n |     Tiempo |
| -----: | ---------: |
|  1.000 |   5,363 ms |
|  2.000 |  11,368 ms |
|  4.000 |  40,759 ms |
|  8.000 | 185,871 ms |
| 16.000 | 812,182 ms |

Al duplicar `n`, el tiempo aumenta aproximadamente entre 2 y 4 veces en estas mediciones. El aumento no es exactamente constante porque influyen los datos generados y las variaciones del entorno. Aun así, la tendencia es compatible con un crecimiento cuadrático: la función compara cada venta con las que vienen después, por lo que realiza alrededor de \(n(n-1)/2\) comparaciones. Si `n` se duplica, la cantidad de comparaciones se acerca a cuadruplicarse.

## Estimación para arreglos mayores

Tomando como referencia los 812,182 ms medidos con 16.000 ventas y suponiendo crecimiento cuadrático:

|         n | Tiempo estimado |
| --------: | --------------: |
|   100.000 |          31,7 s |
| 1.000.000 |        52,9 min |

La estimación para 100.000 ventas es menor a dos minutos, así que se puede ejecutar esa prueba para comparar el tiempo real con la estimación. No ejecuté la medición aquí; estos valores son estimaciones basadas en los datos anteriores.

## Costo de `recurrentes.includes`

`includes` busca un cliente recorriendo el arreglo `recurrentes`. Por eso, cuando se encuentra un cliente repetido, comprobar si ya está registrado puede requerir revisar varios elementos. Este costo se suma a las comparaciones de los dos bucles.

Aunque `includes` añade trabajo y puede hacer que la ejecución sea más lenta, en esta función no basta con multiplicar sin más su costo máximo por todas las comparaciones: solo se llama cuando dos ventas tienen el mismo cliente. En conjunto, el costo sigue siendo cuadrático en el peor caso, O(n²), pero con más trabajo que si solo se contaran las comparaciones de los bucles.

## Conclusión para la gerente

El reporte se vuelve lento porque, al aumentar la cantidad de ventas, el sistema tiene que revisar muchas más parejas de registros y, además, buscar clientes que ya encontró. Por eso, multiplicar las ventas puede aumentar el tiempo de espera mucho más que en la misma proporción.

## Comparación de recorridos y espacio

Las dos versiones devolvieron el mismo total para las 10.000 ventas: `492413000`.

| Versión                                                   | Recorridos                                                                    | Arreglos nuevos | Tiempo | Espacio adicional |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------- | ------ | ----------------- |
| `ventasPorCiudad` con `for`                               | 1 recorrido de las ventas                                                     | 0               | O(n)   | O(1)              |
| `totalCiudadCadena` con `map`, `filter`, `map` y `reduce` | 2 recorridos completos y otros 2 sobre las ventas que coinciden con la ciudad | 3               | O(n)   | O(n)              |

En `totalCiudadCadena`, el primer `map` y el `filter` recorren las `n` ventas. El segundo `map` y el `reduce` recorren solo las ventas que pasaron el filtro. En el peor caso, todas coinciden, así que se recorren hasta `4n` elementos en total.

La versión con `for` solo pasa una vez por las ventas y acumula el resultado en una variable. No crea arreglos auxiliares.

La versión encadenada crea tres arreglos: el primero con las ventas normalizadas, el segundo con las ventas filtradas y el tercero con sus valores. En el peor caso, esos arreglos pueden crecer proporcionalmente a `n`, por lo que su espacio adicional es O(n).

Ambas versiones son O(n) en tiempo. Aunque la versión encadenada hace hasta cuatro recorridos, la cantidad de trabajo crece proporcionalmente a `n`: O(4n). Al simplificar Big O, se eliminan las constantes, así que O(4n) se expresa como O(n).

## Complejidad espacial de las funciones del motor

Considero `n` como la cantidad de ventas, `d` como la cantidad de ciudades distintas y `p` como la cantidad de productos distintos. La tabla incluye la memoria de las estructuras que cada función crea o devuelve.

| Función                | Complejidad espacial | Justificación                                                                                                                                           |
| ---------------------- | -------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `valorVenta`           |                 O(1) | Calcula un valor y no crea estructuras que crezcan con la cantidad de ventas.                                                                           |
| `normalizar`           |                 O(1) | Normaliza un texto a la vez; su espacio es constante respecto de `n`.                                                                                   |
| `totalVendido`         |                 O(1) | Solo mantiene el acumulador `total`.                                                                                                                    |
| `ventaMayor`           |                 O(1) | Mantiene una referencia a la venta mayor.                                                                                                               |
| `ventasPorCiudad`      |                 O(1) | Acumula el total sin crear arreglos.                                                                                                                    |
| `unidadesVendidas`     |                 O(1) | Solo mantiene un acumulador.                                                                                                                            |
| `ticketPromedio`       |                 O(1) | Usa variables escalares y llama a `totalVendido`, que no crea arreglos.                                                                                 |
| `totalVendidoM`        |                 O(1) | `reduce` acumula un número, sin crear un arreglo nuevo.                                                                                                 |
| `unidadesVendidasM`    |                 O(1) | `reduce` acumula un número.                                                                                                                             |
| `ventasPorCiudadM`     |                 O(n) | `filter` crea un arreglo con las ventas coincidentes; en el peor caso puede contener las `n` ventas.                                                    |
| `ventaMayorM`          |                 O(1) | `reduce` mantiene la referencia a la venta mayor, sin crear un arreglo.                                                                                 |
| `ticketPromedioM`      |                 O(n) | `filter` crea un arreglo de ventas válidas que, en el peor caso, puede contener las `n` ventas.                                                         |
| `totalPorCiudad`       | O(d), peor caso O(n) | El objeto de totales guarda una entrada por ciudad distinta. Si cada venta corresponde a una ciudad diferente, puede guardar hasta `n` entradas.        |
| `unidadesPorProducto`  | O(p), peor caso O(n) | El objeto guarda una entrada por producto distinto, hasta `n` en el peor caso.                                                                          |
| `topProductosPorValor` | O(p), peor caso O(n) | Guarda los totales por producto y crea arreglos/objetos con `Object.entries`, `map` y `slice`. El espacio crece con la cantidad de productos distintos. |
| `ventasDelDia`         |                 O(n) | `filter` crea un arreglo con las ventas de la fecha; en el peor caso puede incluir las `n` ventas.                                                      |

### Comparación

Las versiones que usan ciclos o `reduce` para mantener solo un acumulador o una referencia usan memoria adicional constante, O(1). Las versiones que crean arreglos mediante `filter`, `map` u `Object.entries` usan espacio proporcional a los elementos procesados, O(n) en el peor caso.

`totalPorCiudad` y `unidadesPorProducto` no guardan necesariamente una entrada por venta: guardan una por cada ciudad o producto distinto. Por eso su espacio puede expresarse como O(d) y O(p), respectivamente; ambos pueden llegar a O(n).

`topProductosPorValor` crea estructuras para reunir y ordenar los totales de todos los productos, aunque al final devuelva solo los primeros `k`. Por eso su espacio depende de la cantidad de productos distintos, no solo de `k`.

### Mediciones

La generación de ventas se realizó antes de iniciar el cronómetro.

|       n |   Original | Versión con `Set` | Conteo con `Map` |
| ------: | ---------: | ----------------: | ---------------: |
|   1.000 |   4,747 ms |          0,108 ms |         0,132 ms |
|   5.000 |  63,674 ms |          0,585 ms |         0,630 ms |
|  10.000 | 297,286 ms |          1,028 ms |         1,002 ms |
| 100.000 |  No medido |         12,727 ms |         7,902 ms |

La función original se midió hasta 10.000 ventas; no se probó con 100.000. Los tiempos pueden variar según el equipo y los datos generados.

### Complejidad y uso de memoria

La función original compara pares de ventas, por lo que su tiempo de ejecución es O(n²). Las versiones con `Set` y `Map` recorren las ventas una vez; su tiempo esperado es O(n).

Las nuevas versiones usan memoria adicional para guardar clientes. La versión con `Set` almacena clientes vistos y recurrentes; la versión con `Map` guarda un conteo por cliente. El espacio de ambas es O(u), donde `u` es la cantidad de clientes distintos; en el peor caso, puede ser O(n).

El intercambio es más uso de memoria a cambio de menos tiempo de ejecución. Las mediciones muestran que las versiones con `Set` y `Map` son considerablemente más rápidas, especialmente a medida que aumenta la cantidad de ventas.
