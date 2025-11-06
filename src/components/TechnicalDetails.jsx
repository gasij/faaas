import React from 'react'
import Section from './Section'
import { motion } from 'framer-motion'

const TechnicalDetails = () => {
  return (
    <Section title="Технические детали">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Требования
        </h3>
        <ul style={{ marginLeft: '30px', lineHeight: '1.8', marginBottom: '30px' }}>
          <li><strong>Платформа:</strong> Windows x64</li>
          <li><strong>.NET Runtime:</strong> Не требуется (автономное приложение)</li>
          <li><strong>Минимальная версия .NET:</strong> 6.0 (для разработки)</li>
          <li><strong>Операционная система:</strong> Windows 10/11 или Windows Server 2016+</li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ marginTop: '40px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Производительность
        </h3>
        <ul style={{ marginLeft: '30px', lineHeight: '1.8', marginBottom: '30px' }}>
          <li><strong>Временная сложность:</strong> O((V + E) log V), где V - количество вершин, E - количество ребер</li>
          <li><strong>Пространственная сложность:</strong> O(V + E)</li>
          <li><strong>Ускорение:</strong> Зависит от количества ядер процессора и структуры графа
            <ul style={{ marginTop: '10px', marginLeft: '20px' }}>
              <li>На графах с большим количеством ребер ускорение может достигать 2-4x на 4-ядерном процессоре</li>
            </ul>
          </li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ marginTop: '40px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Потокобезопасность
        </h3>
        <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
          Система использует следующие механизмы для обеспечения корректности:
        </p>
        <ul style={{ marginLeft: '30px', lineHeight: '1.8', marginBottom: '30px' }}>
          <li><strong>ConcurrentDictionary:</strong> Потокобезопасный словарь для хранения расстояний и предыдущих вершин</li>
          <li><strong>TryUpdate:</strong> Атомарная операция обновления значений в словаре</li>
          <li><strong>Lock:</strong> Синхронизация доступа к очереди приоритетов</li>
          <li><strong>ConcurrentDictionary для processed:</strong> Потокобезопасная проверка обработанных вершин</li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{
          marginTop: '40px',
          background: 'rgba(255, 193, 7, 0.1)',
          borderLeft: '4px solid #ffc107',
          padding: '20px',
          borderRadius: '8px'
        }}
      >
        <h3 style={{ fontSize: '1.5rem', color: '#ffc107', marginBottom: '20px' }}>
          Ограничения
        </h3>
        <ul style={{ marginLeft: '30px', lineHeight: '1.8' }}>
          <li>Алгоритм работает только с неотрицательными весами ребер</li>
          <li>Для графов с отрицательными весами требуется алгоритм Беллмана-Форда</li>
          <li>Максимальный размер графа ограничен доступной памятью</li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8 }}
        style={{ marginTop: '40px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Структура проекта
        </h3>
        <div style={{
          background: 'var(--code-bg)',
          padding: '20px',
          borderRadius: '10px',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-color)',
          whiteSpace: 'pre'
        }}>
{`ShortestPathParallel/
├── Graph.cs                    # Класс графа
├── ParallelDijkstra.cs         # Многопоточный алгоритм Дейкстры
├── Program.cs                  # Точка входа и примеры использования
├── ShortestPathParallel.csproj # Файл проекта
└── ShortestPathParallel.exe    # Исполняемый файл`}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.0 }}
        style={{ marginTop: '40px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Разработка
        </h3>
        <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '15px' }}>
          Сборка проекта
        </h4>
        <div style={{
          background: 'var(--code-bg)',
          padding: '20px',
          borderRadius: '10px',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-color)',
          whiteSpace: 'pre'
        }}>
{`# Debug сборка
dotnet build

# Release сборка
dotnet build -c Release

# Публикация автономного exe
dotnet publish -c Release`}
        </div>
        <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginTop: '30px', marginBottom: '15px' }}>
          Тестирование
        </h4>
        <p style={{ lineHeight: '1.8' }}>
          Программа включает встроенные тесты:
        </p>
        <ul style={{ marginLeft: '30px', lineHeight: '1.8' }}>
          <li>Проверка корректности на простом графе</li>
          <li>Тестирование производительности на больших графах</li>
          <li>Сравнение производительности с разным количеством потоков</li>
        </ul>
      </motion.div>
    </Section>
  )
}

export default TechnicalDetails

