// Files are imported by the preview route only. Keep the public build free of review photos.
const images = import.meta.glob<string>('./photos/*.webp', { eager: true, import: 'default' })
const dates = {
  demo: '29 октября 2025, 11:26',
  slab: '17 ноября 2025, 16:38',
  isolation: '18 ноября 2025, 13:22',
  screed: '24 декабря 2025, 11:37',
  curing: '26 декабря 2025, 17:02',
  studs: '15 января 2026, 20:46',
  pipes: '29 января 2026, 22:55',
  cladding: '11 марта 2026, 21:55',
  panel: '3 июня 2026, 19:08',
  finishes: '22 октября 2026, 19:18',
  thermal: '26 ноября 2026, 13:21',
  bath: '26 ноября 2026, 22:20',
} as const

// Display-only tone curves. Keep all measurements and construction details in the file intact.
export const toneCurves = {
  lowLight: [0.67, 0.69, 0.61],
  concrete: [0.92, 0.93, 0.89],
  daylight: [0.96, 0.97, 0.95],
  tungsten: [0.91, 0.91, 0.82],
  board: [0.8, 0.86, 0.84],
  wood: [0.79, 0.83, 0.77],
  bath: [0.89, 0.91, 0.88],
  meter: [0.96, 0.96, 0.96],
} as const

function photo(
  id: string,
  date: keyof typeof dates,
  caption: string,
  tone: keyof typeof toneCurves,
  orientation: 'vertical' | 'horizontal' = 'vertical',
) {
  const src = images[`./photos/korablestroiteley-${id}.webp`]
  if (!src) throw new Error(`Missing project photo ${id}`)
  const [width, height] =
    id === '0004'
      ? [960, 1280]
      : id === '0376'
        ? [1280, 1707]
        : orientation === 'horizontal'
          ? [2048, 1536]
          : [1536, 2048]
  return {
    src,
    width,
    height,
    caption,
    filterId: `korablestroiteley-${tone}`,
    file: `IMG_${id}.${['0004', '0553', '0554'].includes(id) ? 'jpg' : 'JPG'}`,
    albumGroup: dates[date],
  }
}
export const stageMedia = {
  demolition: [
    photo(
      '3274',
      'slab',
      'После демонтажа видны основание пола и швы перекрытия.',
      'lowLight',
      'horizontal',
    ),
    photo('0004', 'demo', 'Перегородки разобраны, строительный мусор собран в мешки.', 'concrete'),
  ],
  floor: [
    photo(
      '3318',
      'isolation',
      'Под стяжкой лежит звукоизоляция с проклеенными стыками.',
      'daylight',
      'horizontal',
    ),
    photo(
      '3885',
      'screed',
      'Новая полусухая стяжка у окон. Выводы коммуникаций оставили открытыми.',
      'tungsten',
      'horizontal',
    ),
    photo(
      '3973',
      'curing',
      'Стяжку укрыли плёнкой на время набора прочности.',
      'concrete',
      'horizontal',
    ),
  ],
  layout: [
    photo(
      '4227',
      'studs',
      'Металлический каркас новых перегородок и дверные проёмы.',
      'concrete',
      'horizontal',
    ),
    photo('4229', 'studs', 'Узел пересечения перегородок до обшивки.', 'concrete', 'horizontal'),
    photo('5188', 'cladding', 'Стены после обшивки. У двери оставлены выводы кабелей.', 'board'),
  ],
  electric: [
    photo(
      '4228',
      'studs',
      'Кабельные линии у входа до сборки распределительного щита.',
      'tungsten',
      'horizontal',
    ),
    photo('0376', 'panel', 'Щит с закрытой дверцей в прихожей до монтажа потолка.', 'tungsten'),
    photo('8591', 'finishes', 'Точечные светильники и настенный свет у входной двери.', 'tungsten'),
  ],
  plumbing: [
    photo(
      '4490',
      'pipes',
      'Отмечаем положение труб горячей и холодной воды относительно каркаса.',
      'meter',
    ),
    photo('4491', 'pipes', 'Второй замер ниже по стене, до закрытия перегородки.', 'meter'),
  ],
  finish: [
    photo(
      '8589',
      'finishes',
      'Кухня во время установки мебели. На фартуке ещё есть защитная плёнка.',
      'tungsten',
    ),
    photo(
      '8592',
      'finishes',
      'Вид через открытый проём на коридор с контурной подсветкой.',
      'concrete',
    ),
    photo('9262', 'thermal', 'Проверка пола санузла тепловизором у входа.', 'meter'),
  ],
  result: [
    photo('8593', 'finishes', 'Панели под дерево и непрерывная линия света в коридоре.', 'wood'),
    photo(
      '0554',
      'bath',
      'Зелёная плитка у ванны, зеркало с подсветкой и встроенная раковина.',
      'bath',
    ),
    photo(
      '0553',
      'bath',
      'Подвесной унитаз и гигиенический душ у стены с отделкой под дерево.',
      'bath',
    ),
  ],
}
export const casePhotos = Object.values(stageMedia).flat()
export const cover = stageMedia.result[1]
