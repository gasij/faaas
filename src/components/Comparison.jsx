import React from 'react'
import Section from './Section'
import { motion } from 'framer-motion'

const Comparison = () => {
  const comparisonData = [
    {
      aspect: "Обработка соседей",
      single: "Последовательный цикл: for each (neighbor in neighbors)",
      multi: "Параллельный цикл: Parallel.ForEach(neighbors, ...)"
    },
    {
      aspect: "Использование CPU",
      single: "Максимум 1 ядро загружено на 100%",
      multi: "Все доступные ядра загружены работой"
    },
    {
      aspect: "Управление",
      single: "Один поток управляет всей логикой",
      multi: "Менеджер потоков .NET динамически распределяет задачи"
    },
    {
      aspect: "Сложность",
      single: "Относительно проста для понимания",
      multi: "Высокая сложность из-за необходимости синхронизации"
    }
  ]

  return (
    <Section title="Сравнение с однопоточной версией">
      <div style={{ overflowX: 'auto', marginTop: '30px' }}>
        <motion.table
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
          }}
        >
          <thead>
            <tr style={{
              background: 'var(--gradient-1)',
              color: 'white'
            }}>
              <th style={{
                padding: '20px',
                textAlign: 'left',
                fontWeight: 'bold',
                fontSize: '1.1rem'
              }}>
                Аспект
              </th>
              <th style={{
                padding: '20px',
                textAlign: 'left',
                fontWeight: 'bold',
                fontSize: '1.1rem'
              }}>
                Однопоточный алгоритм Дейкстры
              </th>
              <th style={{
                padding: '20px',
                textAlign: 'left',
                fontWeight: 'bold',
                fontSize: '1.1rem'
              }}>
                Данная многопоточная система
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonData.map((row, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{
                  background: index % 2 === 0 ? 'var(--bg-secondary)' : 'var(--bg-tertiary)',
                  borderBottom: '1px solid var(--border-color)'
                }}
                whileHover={{
                  background: 'var(--bg-tertiary)',
                  transition: { duration: 0.2 }
                }}
              >
                <td style={{
                  padding: '20px',
                  fontWeight: 'bold',
                  color: 'var(--accent-primary)',
                  borderRight: '1px solid var(--border-color)'
                }}>
                  {row.aspect}
                </td>
                <td style={{
                  padding: '20px',
                  color: 'var(--text-secondary)',
                  borderRight: '1px solid var(--border-color)'
                }}>
                  {row.single}
                </td>
                <td style={{
                  padding: '20px',
                  color: 'var(--text-primary)'
                }}>
                  {row.multi}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
    </Section>
  )
}

export default Comparison

