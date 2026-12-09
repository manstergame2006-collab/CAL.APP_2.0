/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'sin-dependencias-circulares',
      comment: 'Los ciclos hacen que los módulos deban cambiar y probarse juntos.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'presentacion-no-accede-a-persistencia',
      comment: 'Las rutas y controladores deben pasar por la aplicación.',
      severity: 'error',
      from: { path: '^src/presentation/' },
      to: { path: '^src/persistence/' },
    },
    {
      name: 'dominio-independiente',
      comment: 'El dominio no debe depender de capas externas (presentación, aplicación o persistencia).',
      severity: 'error',
      from: { path: '^src/domain/' },
      to: { path: '^src/(presentation|application|persistence)/' },
    },
    {
      name: 'aplicacion-no-accede-a-presentacion',
      comment: 'Los casos de uso no deben depender de controladores ni rutas.',
      severity: 'error',
      from: { path: '^src/application/' },
      to: { path: '^src/presentation/' },
    },
  ],
  options: {
    doNotFollow: {
      path: 'node_modules',
    },
  },
};
