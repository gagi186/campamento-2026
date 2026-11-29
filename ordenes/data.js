// Datos de la relación de órdenes. Después de editar este archivo,
// cambia la versión de CACHE en sw.js (por ejemplo v2) para que los teléfonos bajen la nueva.
window.DATA = {
  titulo: 'Órdenes de comida',
  fecha: '25/11 y 29/11/2026',
  precio: 90,
  // Canal de sincronización entre celulares (ntfy.sh). Cambia el topic para empezar una lista nueva.
  sync: { server: 'https://ntfy.sh', topic: 'ordenes-comida-9b38fa9212832bc3' },
  // [ticket, cliente, órdenes, fecha del pedido 'AAAA-MM-DD HH:MM' (la hora es opcional)]
  ordenes: [
    // 29/11/2026
    ['1-0453', 'Mario Montaño', 3, '2026-11-29 12:23'],
    ['1-0452', 'Benito', 1, '2026-11-29 11:32'],
    ['1-0451', 'Jaaziel', 6, '2026-11-29 10:36'],
    ['1-0450', 'Ruben', 2, '2026-11-29 10:34'],
    ['1-0449', 'Israel', 4, '2026-11-29 10:33'],
    // 25/11/2026
    ['2-1504', 'Jael', 2, '2026-11-25'],
    ['2-1503', 'Adrian', 3, '2026-11-25'],
    ['2-1502', 'Pastor Raul', 2, '2026-11-25'],
    ['2-1501', 'Berni', 4, '2026-11-25'],
    ['2-1500', 'Gerardo Falcon', 4, '2026-11-25'],
    ['2-1499', 'Emmanuel', 3, '2026-11-25'],
    ['2-1498', 'Caled', 3, '2026-11-25'],
    ['2-1497', 'Candy', 5, '2026-11-25'],
    ['2-1496', 'Pedro Ortega', 4, '2026-11-25'],
    ['2-1495', 'Laura R', 2, '2026-11-25'],
    ['2-1494', 'Alejandro', 4, '2026-11-25'],
    ['2-1493', 'Emilio', 4, '2026-11-25'],
    ['2-1492', 'Maru M', 3, '2026-11-25'],
    ['2-1491', 'Marisol', 2, '2026-11-25'],
    ['2-1490', 'Hefzi', 3, '2026-11-25'],
    ['2-1489', 'Maru Perez', 3, '2026-11-25'],
    ['2-1488', 'Carmen', 1, '2026-11-25'],
    ['2-1487', 'Sin nombre', 1, '2026-11-25'],
    ['2-1486', 'Martin', 3, '2026-11-25']
  ]
};
