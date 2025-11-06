import React from 'react'
import Section from './Section'
import { motion } from 'framer-motion'

const Algorithm = () => {
  const steps = [
    {
      title: "Инициализация",
      items: [
        "Расстояние до начальной вершины устанавливается в 0",
        "Расстояния до всех остальных вершин устанавливаются в бесконечность",
        "Начальная вершина добавляется в очередь приоритетов"
      ]
    },
    {
      title: "Основной цикл",
      items: [
        "Из очереди приоритетов извлекается вершина с минимальным расстоянием",
        "Проверяется, не была ли вершина уже обработана",
        "Вершина помечается как обработанная"
      ]
    },
    {
      title: "Параллельная обработка соседей",
      items: [
        "Для каждого соседа текущей вершины параллельно выполняется:",
        "  • Вычисление нового расстояния через текущую вершину",
        "  • Атомарное обновление расстояния, если оно лучше текущего",
        "  • Обновление информации о предыдущей вершине",
        "  • Добавление соседа в очередь приоритетов для дальнейшей обработки"
      ]
    },
    {
      title: "Потокобезопасность",
      items: [
        "Используется ConcurrentDictionary для хранения расстояний и предыдущих вершин",
        "Атомарные операции TryUpdate для обновления расстояний",
        "Блокировки для синхронизации доступа к очереди приоритетов"
      ]
    }
  ]

  return (
    <Section title="Алгоритм работы" subtitle="Многопоточная реализация алгоритма Дейкстры">
      <div style={{ marginTop: '30px' }}>
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            style={{
              background: 'var(--bg-tertiary)',
              padding: '25px',
              borderRadius: '12px',
              marginBottom: '20px',
              border: '1px solid var(--border-color)',
              borderLeft: '4px solid var(--accent-primary)'
            }}
          >
            <h4 style={{
              fontSize: '1.3rem',
              color: 'var(--accent-primary)',
              marginBottom: '15px',
              fontWeight: 'bold'
            }}>
              {index + 1}. {step.title}:
            </h4>
            <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
              {step.items.map((item, i) => (
                <li key={i} style={{ marginBottom: '8px', color: 'var(--text-secondary)' }}>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        style={{
          marginTop: '40px',
          background: 'rgba(102, 126, 234, 0.1)',
          padding: '25px',
          borderRadius: '12px',
          border: '1px solid var(--accent-primary)'
        }}
      >
        <h3 style={{
          fontSize: '1.3rem',
          color: 'var(--accent-primary)',
          marginBottom: '15px'
        }}>
          Динамическая балансировка нагрузки
        </h3>
        <ul style={{ marginLeft: '20px', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
          <li>Система автоматически использует все доступные ядра процессора</li>
          <li><code>Parallel.ForEach</code> с ограничением <code>MaxDegreeOfParallelism</code> обеспечивает оптимальное распределение нагрузки</li>
          <li>Каждый поток обрабатывает независимый набор соседей, что минимизирует конфликты</li>
        </ul>
      </motion.div>
    </Section>
  )
}

export default Algorithm

