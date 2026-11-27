import { useState } from 'react'
import { MountainSnow } from 'lucide-react'

const captions = {
  hero: 'Сноубордист поднимает облако снега на целине',
  group: 'Группа сноубордистов готовится к спуску',
  private: 'Сноубордист в повороте на склоне',
  kids: 'Учебный склон Шымбулака',
  'trainer-1': 'Подготовка сноубордов к спуску',
  'trainer-2': 'Инструктор школы в повороте на лыжах',
  'trainer-3': 'Склоны Шымбулака',
}
export default function RealPhoto({ name, hero = false }) {
  const [failed, setFailed] = useState('')
  return (
    <figure className={'school-photo shot-' + name}>
      {failed === name ? (
        <figcaption>
          <MountainSnow />
          {captions[name]}
        </figcaption>
      ) : (
        <img
          src={'/images/' + name + '.jpg'}
          alt={captions[name]}
          loading={hero ? 'eager' : 'lazy'}
          fetchPriority={hero ? 'high' : 'auto'}
          onError={() => setFailed(name)}
        />
      )}
    </figure>
  )
}
