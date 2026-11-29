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
    ['2-1505', 'Brayan', 4, '2026-11-29 13:13'],
    ['2-1506', 'Rosa Sanchez', 1, '2026-11-29 13:15'],
    ['2-1507', 'Fernando Guzman', 2, '2026-11-29 13:16'],
    ['2-1508', 'Berni', 1, '2026-11-29 13:18'],
    ['2-1509', 'Luci', 6, '2026-11-29 13:20'],
    ['2-1510', 'Mari Jimenez', 1, '2026-11-29 13:21'],
    ['2-1511', 'Nely', 2, '2026-11-29 13:22'],
    ['2-1512', 'Efrain', 2, '2026-11-29 13:23'],
    ['2-1513', 'Oliva Reyes', 3, '2026-11-29 13:24'],
    ['2-1514', 'Santa', 1, '2026-11-29 13:26'],
    ['2-1515', 'Juda', 3, '2026-11-29 13:30'],
    ['2-1516', 'Javier Leon', 1, '2026-11-29 13:30'],
    ['2-1517', 'Lilia', 2, '2026-11-29 13:34'],
    ['2-1518', 'Lety', 2, '2026-11-29 13:34'],
    ['2-1520', 'Naomi', 1, '2026-11-29 13:36'],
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
