// Высоты базы и вершины — из справочника. Промежуточные отметки и углы относятся к модели.
export function mapReadings(resort) {
  const rows = [
    ['База', resort.baseM, 12],
    [
      'Средняя станция',
      resort.name === 'Шымбулак'
        ? 2850
        : Math.round((resort.baseM + 0.6 * (resort.topM - resort.baseM)) / 10) *
          10,
      24,
    ],
    ['Пик', resort.topM, 38],
  ]
  if (resort.zones.length === 1)
    return [{ name: 'Учебная зона', height: resort.topM, angle: 12 }]
  const stations =
    resort.zones.length === 2
      ? [rows[0], ['Верхняя станция', resort.topM, 24]]
      : rows
  return stations.map(([name, height, angle]) => ({ name, height, angle }))
}
export const altitude = (m) => m.toLocaleString('ru-RU') + ' м'
