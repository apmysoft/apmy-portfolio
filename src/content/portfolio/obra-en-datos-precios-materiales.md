---
title: "Obra en datos: cuánto se ha movido el precio de los materiales desde 2020"
seoTitle: "Precios de materiales de construcción desde 2020 | APMY"
description: "Comparé con datos del INE la madera, el acero, el cemento, la cerámica y la energía desde 2020. La madera es la que menos se mueve, pero no ha dejado de subir."
path: "/obra-en-datos-precios-materiales/"
kind: "laboratorio"
chronologicalDate: "2026-12-09"
revised: "2026-12-09"
socialImage: "/images/obra-en-datos-precios-materiales/grafico-materiales.webp"
mediaCredits: ["Capturas de Obra en datos: Antonio Madrazo. Datos: © INE."]
draft: false
---

# Obra en datos: cuánto se ha movido el precio de los materiales desde 2020

Empecé en la oficina técnica de una empresa de estructuras de madera en 2020, justo antes de que se dispararan los precios de los materiales. Seis años después he puesto en una web los índices oficiales del INE para ver qué pasó de verdad y qué significa para quien presupuesta una obra.

![Captura de Obra en datos: titular «La madera es el material más estable de la obra», subidas desde enero de 2020 de madera (32,7 %), acero (35,5 %), cemento (55,9 %), cerámica (52,2 %) y energía (54,3 %), y gráfico de los cinco índices de 2019 a 2026 con base 100 en enero de 2020.](/images/obra-en-datos-precios-materiales/grafico-materiales.webp)

*Los cinco índices con la misma base, enero de 2020 = 100. Datos hasta marzo de 2026.*

| | |
| --- | --- |
| **Fecha** | Diciembre de 2026 |
| **Datos** | Índices de precios de materiales (IMM) y de vivienda (IPV) del INE |
| **Periodo** | Materiales, de abril de 2019 a marzo de 2026. Vivienda, de 2007 a 2025 |
| **Web** | [Obra en datos](https://apmysoft.github.io/obra-en-datos/), se actualiza sola cada semana |

## Lo que vi en la oficina

En aquellos años los precios cambiaban más rápido de lo que se podía presupuestar. En el almacén de materiales, los proveedores cambiaban las tarifas cada semana. Subimos precios y acortamos la validez de los presupuestos: una oferta a varios meses vista era una apuesta.

Entonces era una sensación compartida por todo el sector. Quería saber cuánto había de cierto y cómo había evolucionado cada material.

## Qué dicen los datos

Con enero de 2020 como punto de partida, los cinco índices han subido así hasta marzo de 2026:

| Material | Subida desde enero de 2020 | Pico | Variación mensual típica |
| --- | --- | --- | --- |
| Madera | 33 % | 33 % (marzo de 2026) | 0,8 % |
| Acero | 36 % | 91 % (mayo de 2022) | 2,6 % |
| Cerámica | 52 % | 60 % (febrero de 2023) | 1,8 % |
| Energía | 54 % | 80 % (marzo de 2022) | 5,3 % |
| Cemento | 56 % | 56 % (marzo de 2026) | 1,4 % |

La variación mensual típica es la desviación típica del cambio de un mes a otro: cuánto se mueve el precio, no cuánto sube.

El total engaña. El acero acaba con una subida parecida a la de la madera, pero por el camino llegó a casi duplicarse y luego bajó. La energía subió un 21 % en un solo mes, marzo de 2022.

## Lo que importa al presupuestar

Para una oferta importa tanto cuánto sube un material como cuánto se mueve. Lo que sube de forma previsible se puede repercutir. Lo que salta de un mes a otro obliga a meter colchón en el precio, a acortar la validez de la oferta o a renegociar.

![Panel de Obra en datos con dos gráficos de barras: volatilidad mensual de madera (0,81 %), cemento (1,37 %), cerámica (1,75 %), acero (2,62 %) y energía (5,34 %), y máximo alcanzado sobre enero de 2020 de madera (32,7 %), cemento (55,9 %), cerámica (60,0 %), energía (80,3 %) y acero (91,2 %).](/images/obra-en-datos-precios-materiales/volatilidad-materiales.webp)

*Arriba, cuánto se mueve cada material de un mes a otro. Abajo, el peor momento de cada uno frente a enero de 2020.*

En eso, la madera es la más estable de los cinco. En los 83 meses de la serie, su índice solo se movió más de un 1 % en 9. El acero lo hizo en 45 y la energía en 63. Su peor mes fue febrero de 2022, con un 6,2 %.

De ahí sale el titular de la web: «La madera es el material más estable de la obra». No lo busqué. Apareció al ver los datos, y trabajando con madera me pareció apropiado.

Tres matices para leerlo bien:

- **Estable no es barata.** La madera está en el máximo de toda la serie. Sube poco cada mes, pero no ha dejado de subir: un 23 % entre 2020 y 2022 y un 3 % en el último año. El cemento también está en su máximo.
- **Una estructura de madera no es solo madera.** Lleva herrajes, tornillería y placas de acero, y fabricarla consume energía. Son los dos índices que más se movieron.
- **El índice no es la tarifa del proveedor.** Es una media nacional de muchos productos. Que se mueva poco no contradice lo que veíamos en el almacén: el precio de un producto concreto, o de un proveedor concreto, puede moverse mucho más que la media.

Los índices de precios de materiales son los que se usan para revisar precios en los contratos públicos. El INE los publica con varios meses de retraso: cuando escribo esto, el último dato es de marzo de 2026. Sirven para entender la tendencia y para las revisiones de precio, no para fijar la tarifa de la semana que viene.

## La vivienda en Cantabria

La web también muestra el precio de la vivienda en Cantabria, donde vivo y trabajo, y en el conjunto de España. Hago sobre todo cubiertas y entramado ligero para viviendas, así que me interesa lo que pasa al otro lado del presupuesto: lo que paga quien compra.

Entre 2020 y 2025, el índice subió un 48 % en Cantabria y un 41 % en España. En la vivienda nueva de Cantabria, un 54 %.

## Cómo se hizo

La web la programó una IA. Yo hice de product owner: definí qué quería ver, revisé los datos y fui puliendo la web hasta que se entendía. Ninguna cifra está escrita a mano: un script descarga los índices de la API pública del INE y cada lunes comprueba si hay datos nuevos. Solo los publica si llegan completos y cuadran con los anteriores. El detalle técnico está en la [ficha de Obra en datos en APMYSoft](https://software.apmy.es/proyectos/obra-en-datos/).

Es el mismo planteamiento de [la aplicación de costes](/aplicacion-costes-estructuras/): mi parte es saber qué hay que calcular y comprobar que el resultado es correcto.

## Límites

- Son índices nacionales y medias de muchos productos. No sustituyen a las tarifas de los proveedores.
- Los datos de materiales llegan con meses de retraso, y los de vivienda son medias anuales.
- La web se actualiza sola. Las cifras de este texto son las de marzo de 2026; las de la web pueden ser más recientes.

En la web se puede elegir la fecha de partida, comparar solo los materiales que interesen y descargar los datos: [Obra en datos](https://apmysoft.github.io/obra-en-datos/).
