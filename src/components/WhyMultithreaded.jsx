import React from 'react'
import { motion } from 'framer-motion'
import Section from './Section'
import CodeBlock from './CodeBlock'
import { FaCog, FaUsers, FaBalanceScale, FaLock } from 'react-icons/fa'

const WhyMultithreaded = () => {
  const parallelCode = `Parallel.ForEach(neighbors, parallelOptions, neighbor => {
    // Этот блок кода выполняется параллельно в нескольких потоках
    ProcessNeighbor(currentVertex, neighbor, distances, previous, queue, processed);
});`

  const aspects = [
    {
      icon: <FaCog />,
      title: "Явное создание и использование пула потоков",
      content: (
        <>
          <p>В основе системы лежит использование <strong>Parallel.ForEach</strong> — высокоуровневого API из .NET, который автоматически распределяет работу по множеству потоков из пула потоков.</p>
          <CodeBlock code={parallelCode} language="csharp" />
          <ul style={{ marginTop: '20px', paddingLeft: '30px' }}>
            <li>Когда алгоритм начинает обрабатывать соседей текущей вершины, он не делает это в цикле в одном потоке</li>
            <li>Вместо этого список <code>neighbors</code> делится на части, и каждая часть обрабатывается одновременно в отдельном потоке</li>
            <li>Количество создаваемых потоков контролируется параметром <code>MaxDegreeOfParallelism</code> в <code>parallelOptions</code>, который устанавливается равным <code>threadCount</code> (по умолчанию — количеству ядер процессора)</li>
          </ul>
        </>
      )
    },
    {
      icon: <FaUsers />,
      title: "Параллельная обработка соседних вершин",
      content: (
        <>
          <p>Это сердце многопоточности в данном алгоритме. В классическом алгоритме Дейкстры мы поочередно, в одном потоке, проверяем каждого соседа текущей вершины и обновляем расстояния.</p>
          <p>В данной параллельной версии:</p>
          <ul style={{ paddingLeft: '30px' }}>
            <li>Вершина извлекается из очереди в одном основном потоке</li>
            <li>Но все её соседи обрабатываются параллельно</li>
            <li>Если у вершины 100 соседей и 4 рабочих потока, примерно по 25 соседей будут обрабатываться одновременно на разных ядрах процессора</li>
            <li>Это главный источник ускорения: вместо одного ядра, которое последовательно перебирает всех соседей, работа распределяется по всем доступным ядрам</li>
          </ul>
        </>
      )
    },
    {
      icon: <FaBalanceScale />,
      title: "Динамическая балансировка нагрузки",
      content: (
        <>
          <p>Пул потоков в .NET и <code>Parallel.ForEach</code> реализуют алгоритмы <strong>work-stealing</strong>, которые являются краеугольным камнем многопоточных систем.</p>
          <div style={{
            background: 'rgba(13, 202, 240, 0.1)',
            borderLeft: '4px solid #0dcaf0',
            padding: '15px',
            margin: '20px 0',
            borderRadius: '5px'
          }}>
            <strong>Как это работает:</strong> Если один поток завершил свою порцию работы (например, обработал всех своих соседей) раньше других, он не "сидит без дела", а "крадёт" часть работы из очереди другого, ещё занятого, потока.
          </div>
          <p><strong>Результат:</strong> Все потоки загружены максимально равномерно на протяжении всего времени выполнения алгоритма. Это предотвращает ситуацию, когда один поток работает, а остальные простаивают, ожидая завершения цикла.</p>
        </>
      )
    },
    {
      icon: <FaLock />,
      title: "Конкурентный доступ к общим данным и потокобезопасность",
      content: (
        <>
          <p>Любая настоящая многопоточная система должна безопасно управлять общими ресурсами. Здесь несколько потоков одновременно пытаются читать и изменять одни и те же структуры данных.</p>
          <p>Система использует следующие многопоточные примитивы для обеспечения корректности:</p>
          <ul style={{ paddingLeft: '30px' }}>
            <li><strong>ConcurrentDictionary&lt;TKey, TValue&gt;</strong> для хранения <code>distances</code> и <code>previous</code>: Это специализированный, потокобезопасный словарь. Несколько потоков могут одновременно читать из него и пытаться обновлять значения без явных блокировок, что минимизирует простои</li>
            <li>Используется метод <code>TryUpdate</code> для атомарного обновления расстояния. Это ключевая операция: если два потока одновременно обнаружили, что могут улучшить расстояние до одной и той же вершины, только один из них сможет это сделать, предотвращая состояние гонки (race condition)</li>
            <li><strong>ConcurrentPriorityQueue</strong> с блокировкой (lock): Очередь с приоритетом — это общий ресурс, в который несколько потоков могут одновременно пытаться добавить новые вершины. Для обеспечения её целостности используется механизм блокировки (lock), который гарантирует, что в один момент времени только один поток может изменять внутреннее состояние очереди</li>
            <li><strong>ConcurrentDictionary</strong> для <code>processed</code>: Множество уже обработанных вершин также является общим ресурсом. Потоки должны атомарно проверять, не обработана ли вершина уже, и помечать её как обработанную. ConcurrentDictionary идеально подходит для этой задачи</li>
          </ul>
        </>
      )
    }
  ]

  return (
    <Section title="Почему это многопоточка?" subtitle="Ключевые аспекты">
      <p style={{ fontSize: '1.1rem', marginBottom: '30px', lineHeight: '1.8' }}>
        Система является многопоточной, потому что она сознательно создает и управляет несколькими потоками выполнения для одновременной обработки разных частей задачи поиска кратчайших путей. Это не просто асинхронность или фоновая работа, а именно параллельные вычисления.
      </p>
      
      {aspects.map((aspect, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 }}
          style={{
            background: 'var(--bg-tertiary)',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '30px',
            border: '1px solid var(--border-color)',
            transition: 'all 0.3s ease'
          }}
          whileHover={{ 
            borderColor: 'var(--accent-primary)',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.2)',
            transform: 'translateY(-5px)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <div style={{
              fontSize: '2rem',
              color: 'var(--accent-primary)',
              filter: 'drop-shadow(0 0 10px rgba(102, 126, 234, 0.5))'
            }}>
              {aspect.icon}
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              color: 'var(--text-primary)',
              margin: 0
            }}>
              {aspect.title}
            </h3>
          </div>
          <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            {aspect.content}
          </div>
        </motion.div>
      ))}
    </Section>
  )
}

export default WhyMultithreaded

