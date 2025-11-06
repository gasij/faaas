import React from 'react'
import Section from './Section'
import { motion } from 'framer-motion'

const Conclusion = () => {
  const points = [
    "Намеренно создает несколько потоков для параллельного выполнения одной и той же операции (обработки соседей вершины)",
    "Распределяет вычислительную нагрузку (список соседей) между этими потоками",
    "Использует все доступные ядра процессора для достижения ускорения вычислений",
    "Реализует сложные механизмы синхронизации (ConcurrentDictionary, lock, атомарные операции) для безопасного доступа к общим данным из многих потоков одновременно"
  ]

  return (
    <Section title="Заключение">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}
      >
        Эта система является многопоточной, потому что она:
      </motion.p>
      
      {points.map((point, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
          style={{
            background: 'var(--bg-tertiary)',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: '1px solid var(--border-color)',
            borderLeft: '4px solid var(--accent-primary)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '15px'
          }}
        >
          <div style={{
            fontSize: '1.5rem',
            color: 'var(--accent-primary)',
            fontWeight: 'bold',
            minWidth: '30px'
          }}>
            {index + 1}.
          </div>
          <p style={{
            lineHeight: '1.8',
            color: 'var(--text-secondary)',
            margin: 0,
            flex: 1
          }}>
            {point}
          </p>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
        style={{
          marginTop: '40px',
          background: 'var(--gradient-1)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
        }}
      >
        <p style={{
          fontSize: '1.2rem',
          lineHeight: '1.8',
          color: 'white',
          margin: 0
        }}>
          Таким образом, многопоточность здесь — это не побочный эффект, а основной архитектурный принцип, направленный на значительное повышение производительности при работе с большими графами на многоядерных процессорах.
        </p>
      </motion.div>
    </Section>
  )
}

export default Conclusion

