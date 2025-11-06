import React from 'react'
import Section from './Section'

const Description = () => {
  return (
    <Section title="Описание">
      <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-primary)' }}>
        Многопоточная система для поиска кратчайших путей от заданной вершины до всех остальных в ориентированном взвешенном графе. 
        Система реализует параллельную версию алгоритма Дейкстры с динамической балансировкой нагрузки и потокобезопасными операциями.
      </p>
    </Section>
  )
}

export default Description

