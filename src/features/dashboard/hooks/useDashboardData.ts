export const useDashboardData = () => {
  // Aquí luego conectaremos con una API. Por ahora, datos estáticos.
  const stats = [
    { label: 'Usuarios Activos', value: '2,420', growth: '+12%', color: 'brand' },
    { label: 'Ingresos Mensuales', value: '$42,500', growth: '+5.4%', color: 'blue' },
    { label: 'Tasa de Conversión', value: '18.2%', growth: '-2.1%', color: 'orange' },
  ];

  return { stats };
};