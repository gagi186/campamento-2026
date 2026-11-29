# Campamento 2026 · App offline

App web instalable (PWA) para consultar el programa, el rally, comunión.com, los deportes y los responsables del campamento *Tiempo de conquistar 2026*. Después de abrirla una vez, funciona sin internet.

- **Hoy**: qué está pasando ahora y qué sigue.
- **Programa**: miércoles a domingo, con responsables y notas.
- **Rally**: recorrido por equipo, tabla por ronda o por estación, y las plenarias del sábado.
- **Comunión.com** y **Deportes** (jueves, viernes, sábado).
- **Hospedaje → Hostal**: por persona se marca si ya está hospedada (deslizando), se cambia de hostal y se pone la hora de salida; totales por hostal y lista por hora de salida. Se sincroniza igual que el bus.
- **Hospedaje → Bus** (antes Autobús): lista de hospedaje del domingo con palomita para checar quién sube. Cada celular configura su número de bus; cada encargado comparte su lista por WhatsApp y otro celular la importa para ver quién va en cada bus.
- **Buscar** (lupa): escribe un nombre y ves todo lo que le toca a esa persona.

## Publicarla
Debe servirse por HTTPS (por ejemplo GitHub Pages) para poder instalarla. Abre el enlace en el celular y usa
"Agregar a pantalla de inicio" (iPhone: Compartir → Agregar a inicio; Android: menú → Instalar app).

## Corregir datos
Todos los datos están en `data.js`. Después de editarlo, cambia la versión de `CACHE` en `sw.js`
(por ejemplo `v2`) para que los teléfonos descarguen la nueva versión la próxima vez que tengan internet.

## Órdenes de comida (`/ordenes`)
App aparte en la carpeta `ordenes/`: relación de órdenes de comida a $90 por orden. Se marca cada orden como lista,
se agregan órdenes nuevas (el ticket es opcional) y todos los celulares se sincronizan por ntfy, igual que el bus.
Link: https://gagi186.github.io/campamento-2026/ordenes/ — los datos están en `ordenes/data.js` (sube `CACHE` en `ordenes/sw.js` al editarlo).
