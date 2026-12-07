# Autodiagnóstico: ¿EGEL Quest ayuda de verdad a estudiar?

Revisión hecha el 7 dic 2026, un día antes del examen, contra la guía oficial (data/guia.js) y con los datos del banco.
Los números se obtienen con `node scripts/validar.js` y `node scripts/cobertura.js`.

## Veredicto corto

Sí sirve para el examen, en especial para practicar lo que la guía describe con casos aplicados de tres opciones,
que es el formato del examen. Cubre todas las subáreas y todos los temas, y se ajusta solo al tiempo que te queda.
Tiene límites claros, abajo: Lenguaje y comunicación queda corto, hay pocas preguntas difíciles y una parte
de los temas es inferencia nuestra.

## Qué se comprobó

| Comprobación | Resultado |
|---|---|
| Subáreas y reactivos iguales a la guía (p. 11) | Sí, las 14 |
| Ejercicios por subárea frente a sus reactivos | 333 ejercicios; solo de opción múltiple, entre 1.4 y 3.1 veces los reactivos de cada subárea |
| Ejercicios por tema | Los 106 temas tienen al menos 3 (mediana 3, máximo 8) |
| Formato del examen | 279 de opción múltiple, todas con caso aplicado y 3 opciones; directo 224, completamiento 43, ordenamiento 12 |
| Letra correcta pareja | A 35%, B 33%, C 32% |
| Pista por longitud | La correcta es la opción más larga en 36% de los casos (al azar sería 33%); validar.js avisa si pasa de 40% |
| Claves | La revisión ciega anterior coincidió en 72 de 72. Los 117 ejercicios de hoy los releí uno por uno y corregí 1 (una táctica de seguridad mal clasificada) |
| Pruebas de la app | Doble clic y Docker sin errores en consola; A la medida, Generador (con Claude simulado), simulacro, panel, tarjetas y hoja de repaso con los temas nuevos |

## Lo que hace bien (y por qué ayuda a aprender)

- **Practicar recordando, no releyendo.** Cada ejercicio obliga a responder; "Recuerda primero" esconde las opciones.
- **Retroalimentación inmediata con el porqué.** Explica la correcta y por qué falla cada distractor, y dice el tema de la guía.
- **Mezcla de temas.** Ahora cada sesión, misión y simulacro reparte entre temas antes de repetir uno, y empieza por los que no has practicado.
- **Repaso espaciado.** Un error vuelve 3 ejercicios después y queda en Mis errores hasta acertarlo 2 veces; las tarjetas usan Otra vez, Difícil, Bien y Fácil.
- **Tiempo donde más pesa.** La Siguiente misión elige la subárea con más reactivos por subir; el simulacro respeta la proporción del examen por subárea.
- **Sin castigo.** No hay vidas ni puntos negativos; el cronómetro solo está en el simulacro.

## Límites y riesgos

| Riesgo | Peso | Qué hacer |
|---|---|---|
| 59 de 106 temas son inferidos: la guía no publica temas finos | Medio | Los marcados "de la guía" en el panel son la apuesta segura; dales prioridad si te falta tiempo |
| Pocas preguntas difíciles: 20 de 279 (7%), y la guía dice que el examen mide razonamiento | Medio | Usa el simulacro y, en claude.ai, el Generador con la instrucción "más difíciles" |
| Lenguaje y comunicación: 19 preguntas, contra 60 reactivos del examen | Alto para esa sección | Practica las 19 y la guía interactiva de Ceneval (guias-egel.ceneval.edu.mx) |
| No hay multirreactivos disciplinarios (un caso con varias preguntas) | Bajo | La guía los usa sobre todo en comprensión lectora; ahí sí hay uno (Siam) |
| El simulacro tiene 30 preguntas; el examen, 143 disciplinares en 4 h 30 min | Bajo | Calcula unos 2 minutos por reactivo; si te sobra tiempo, haz el simulacro dos veces seguidas |
| 100 casos antiguos usan la empresa ficticia Nimbus Software, menos parecido a la guía | Bajo | No cambia lo que se evalúa |
| Lo que genera Claude no tiene revisión | Bajo | Usa Verificar o Reportar en cada ejercicio generado |
| Las claves de los 4 ejemplos oficiales disciplinarios son nuestras (la guía no las publica) | Bajo | La app lo avisa al responderlos |

## Cómo usarla en el día que queda

1. **Simulacro relámpago** (unos 60 min). Te dice dónde estás parada por área.
2. **Misiones** de 10 ejercicios hasta la comida. Eligen solas la subárea que más suma (Desarrollo pesa 49 de 143).
3. **Mis errores** hasta vaciarlo, o casi.
4. **Temas sin practicar.** En el panel abre cada subárea y toca los temas marcados "sin practicar", o usa A la medida con el filtro "Temas sin practicar".
5. **Lenguaje y comunicación**: las 19 preguntas, en la tarde.
6. **Repaso exprés de tarjetas** en la noche, y la **Hoja de repaso final** impresa para la mañana del examen.

Ritmo realista: de 150 a 200 ejercicios en el día. No hace falta terminar el banco; la app pone primero lo que más pesa y lo que no has visto.
