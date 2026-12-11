# Simulador de propagación de ondas

Trabajo Práctico Integrador de Física I · Grupo 2  
**Integrantes:** Jeremías Souto y Delfina Basso

## Uso del simulador

Al abrir la página, se muestra una onda en movimiento. Cada onda cuenta con controles independientes para modificar su amplitud, longitud de onda, frecuencia y color.

- Mueva el deslizador para cambiar el valor de un parámetro de forma inmediata. El campo numérico se actualiza con el valor seleccionado.
- Para ingresar un valor exacto, escríbalo en el campo numérico y seleccione **Aplicar**.
- Seleccione **Agregar onda** para comparar hasta tres ondas en el mismo gráfico. Cada onda nueva se crea con los valores predeterminados.
- Seleccione **Quitar onda** para eliminar la curva y los controles correspondientes. El simulador mantiene al menos una onda visible.
- Cuando dos o más ondas tienen los mismos parámetros físicos, sus curvas coinciden y el trazo alterna entre sus colores.

| Parámetro | Valor inicial | Rango |
| --- | ---: | ---: |
| Amplitud | 80 px | 10–150 px |
| Longitud de onda | 200 px | 50–400 px |
| Frecuencia | 1 Hz | 0,1–3 Hz |

Las distancias del gráfico se expresan en píxeles.

## Modelo físico

El simulador representa una onda sinusoidal que se propaga hacia la derecha. Su desplazamiento se calcula mediante las siguientes ecuaciones:
# Simulador de propagación de ondas

Trabajo Práctico Integrador de Física I · Grupo 2  
**Integrantes:** Jeremías Souto y Delfina Basso

## Uso del simulador

Al abrir la página, se muestra una onda en movimiento. Cada onda cuenta con controles independientes para modificar su amplitud, longitud de onda, frecuencia, fase inicial y color.

- Mueva el deslizador para cambiar el valor de un parámetro de forma inmediata. El campo numérico se actualiza con el valor seleccionado.
- Para ingresar un valor exacto, escríbalo en el campo numérico y seleccione **Aplicar**.
- Seleccione **Agregar onda** para comparar hasta tres ondas en el mismo gráfico. Cada onda nueva se crea con los valores predeterminados.
- Seleccione **Quitar onda** para eliminar la curva y los controles correspondientes. El simulador mantiene al menos una onda visible.
- Cuando dos o más ondas tienen la misma amplitud, longitud de onda, frecuencia y fase inicial equivalente, sus curvas coinciden y el trazo alterna entre sus colores.

| Parámetro | Valor inicial | Rango |
| --- | ---: | ---: |
| Amplitud | 80 px | 10–150 px |
| Longitud de onda | 200 px | 50–400 px |
| Frecuencia | 1 Hz | 0,1–3 Hz |
| Fase inicial | 0° | 0°–360° |

Las distancias del gráfico se expresan en píxeles. Una fase inicial de 360° equivale a 0°.

## Modelo físico

El simulador representa una onda sinusoidal que se propaga hacia la derecha. Su desplazamiento se calcula mediante las siguientes ecuaciones:

```text
y(x, t) = A · sen(kx − ωt + φ)
k = 2π / λ
ω = 2πf
```

- `x` es la posición a lo largo del medio y `t` es el tiempo de simulación.
- `y(x, t)` es el desplazamiento respecto de la posición de equilibrio.
- `A` es la amplitud o desplazamiento máximo.
- `λ` es la longitud de onda, es decir, la distancia entre dos crestas consecutivas.
- `f` es la frecuencia, medida en ciclos por segundo.
- `k` es el número de onda y `ω` es la frecuencia angular.
- `φ` es la fase inicial. El control permite ingresarla en grados.

