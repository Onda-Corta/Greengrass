/* Demostraciones que se cargan desde la barra lateral de /wf/demos.
   nombre/corto en español, name/short en inglés; corto/short se usan en la barra inferior del móvil.
   Cambia aquí el cliente y las direcciones; también se pueden cambiar
   desde la propia pantalla (se guardan en el navegador) o con parámetros:
   ?cliente=Nombre&logo=https://…/logo.png&monitor=https://…&constructor=https://…
   El id 'constructor' es el del Gestor de campañas (demo.ondacorta.net/operator), que antes
   se llamaba Constructor; el Constructor de hoy es otra herramienta (builder.ondacorta.net),
   que esta página no carga.  */
window.GG_DEMOS = {
  cliente: { nombre: '*Core', logo: '' },
  demos: [
    { id: 'monitor', nombre: 'Monitor de difusión', corto: 'Monitor', name: 'Broadcast monitor', short: 'Monitor', icono: 'tv', url: 'https://onda-corta-ui.onda-corta.workers.dev' },
    { id: 'constructor', nombre: 'Gestor de campañas', corto: 'Campañas', name: 'Campaign Manager', short: 'Campaigns', icono: 'megaphone', url: 'https://demo.ondacorta.net/operator' }
  ]
};
