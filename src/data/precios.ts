/**
 * Precio medio de OFERTA por m² (no de venta escriturada). idealista, informe de agosto de 2026, consultado el 28/09/2026.
 * Etxebarri, Arrigorriaga, Zaratamo y los distritos de Pozokoetxe, San Miguel y Urbi no tenían dato publicado ese mes.
 */
export const precios = {
  mes: 'agosto de 2026',
  fuente: 'idealista, informe de precios de la vivienda en venta',
  url: 'https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/venta/euskadi/vizcaya/basauri/',
  urlBizkaia: 'https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/venta/euskadi/vizcaya/',
  filas: [
    { zona: 'Basauri', eur: 3148, anual: '+11,4 %', destacado: true },
    { zona: 'Basauri · Centro, Ariz y Uribarri', eur: 3177, anual: '+0,3 %' },
    { zona: 'Basauri · Kalero y Basozelai', eur: 3139, anual: '+15,6 %' },
    { zona: 'Galdakao', eur: 3088, anual: '+10,0 %' },
    { zona: 'Amorebieta-Etxano', eur: 3026, anual: '+5,6 %' },
    { zona: 'Bilbao', eur: 4201, anual: '+10,6 %' },
    { zona: 'Bizkaia', eur: 3590, anual: '+10,8 %' },
  ],
};
