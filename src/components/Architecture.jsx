import React from 'react'
import { motion } from 'framer-motion'
import Section from './Section'
import CodeBlock from './CodeBlock'

const Architecture = () => {
  const graphCode = `using System;
using System.Collections.Generic;
using System.Linq;

namespace ShortestPathParallel
{
    /// <summary>
    /// Представляет ориентированный взвешенный граф
    /// </summary>
    public class Graph
    {
        private readonly Dictionary<int, List<Edge>> _adjacencyList;
        private readonly int _vertexCount;

        public Graph(int vertexCount)
        {
            _vertexCount = vertexCount;
            _adjacencyList = new Dictionary<int, List<Edge>>();
            
            // Инициализируем списки смежности для всех вершин
            for (int i = 0; i < vertexCount; i++)
            {
                _adjacencyList[i] = new List<Edge>();
            }
        }

        /// <summary>
        /// Добавляет ориентированное ребро в граф
        /// </summary>
        public void AddEdge(int from, int to, double weight)
        {
            if (from < 0 || from >= _vertexCount || to < 0 || to >= _vertexCount)
                throw new ArgumentException("Некорректные индексы вершин");

            _adjacencyList[from].Add(new Edge(to, weight));
        }

        /// <summary>
        /// Получает список смежных вершин для заданной вершины
        /// </summary>
        public List<Edge> GetNeighbors(int vertex)
        {
            return _adjacencyList.ContainsKey(vertex) 
                ? _adjacencyList[vertex] 
                : new List<Edge>();
        }

        /// <summary>
        /// Количество вершин в графе
        /// </summary>
        public int VertexCount => _vertexCount;

        /// <summary>
        /// Представляет ребро графа с весом
        /// </summary>
        public class Edge
        {
            public int To { get; }
            public double Weight { get; }

            public Edge(int to, double weight)
            {
                To = to;
                Weight = weight;
            }
        }
    }
}`

  const processVertexCode = `private void ProcessVertexParallel(int vertex, 
    double currentDistance,
    ConcurrentDictionary<int, double> distances,
    ConcurrentDictionary<int, int?> previous,
    ConcurrentPriorityQueue<int, double> priorityQueue,
    ConcurrentDictionary<int, bool> processed)
{
    if (double.IsPositiveInfinity(currentDistance))
        return;

    var neighbors = _graph.GetNeighbors(vertex);

    // Используем Parallel.ForEach с ограничением степени параллелизма
    var parallelOptions = new ParallelOptions
    {
        MaxDegreeOfParallelism = _threadCount
    };

    Parallel.ForEach(neighbors, parallelOptions, neighbor =>
    {
        // Пропускаем уже обработанные вершины
        if (processed.ContainsKey(neighbor.To))
            return;

        var newDistance = currentDistance + neighbor.Weight;

        // Потокобезопасное обновление расстояния с использованием оптимистичной блокировки
        bool updated = false;
        int attempts = 0;
        const int maxAttempts = 100;

        while (!updated && attempts < maxAttempts)
        {
            attempts++;
            var oldDistance = distances[neighbor.To];

            // Если новое расстояние не лучше, прекращаем попытки
            if (newDistance >= oldDistance)
            {
                updated = true;
                continue;
            }

            // Пытаемся атомарно обновить расстояние
            updated = distances.TryUpdate(neighbor.To, newDistance, oldDistance);
            
            if (updated)
            {
                // Обновляем предыдущую вершину
                previous[neighbor.To] = vertex;
                
                // Добавляем в очередь приоритетов для дальнейшей обработки
                priorityQueue.Enqueue(neighbor.To, newDistance);
            }
            else
            {
                // Другая нить могла обновить расстояние, проверяем снова
                Thread.Yield();
            }
        }
    });
}`

  const usageCode = `var graph = new Graph(6);
graph.AddEdge(0, 1, 4);
graph.AddEdge(0, 2, 2);
graph.AddEdge(1, 3, 5);`

  return (
    <Section title="Архитектура" subtitle="Компоненты системы">
      <div style={{ marginTop: '30px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '15px' }}>
            1. Graph (Graph.cs)
          </h3>
          <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
            Класс, представляющий ориентированный взвешенный граф.
          </p>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Основные методы:</p>
          <ul style={{ marginLeft: '30px', marginBottom: '20px', lineHeight: '1.8' }}>
            <li><code>Graph(int vertexCount)</code> - конструктор, создает граф с заданным количеством вершин</li>
            <li><code>AddEdge(int from, int to, double weight)</code> - добавляет ориентированное ребро</li>
            <li><code>GetNeighbors(int vertex)</code> - возвращает список соседних вершин</li>
            <li><code>VertexCount</code> - свойство, возвращающее количество вершин в графе</li>
          </ul>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Пример использования:</p>
          <CodeBlock code={usageCode} language="csharp" />
          <p style={{ marginTop: '20px', marginBottom: '15px', fontWeight: 'bold' }}>Реализация класса Graph:</p>
          <CodeBlock code={graphCode} language="csharp" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginTop: '40px' }}
        >
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '15px' }}>
            2. ParallelDijkstra (ParallelDijkstra.cs)
          </h3>
          <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
            Основной класс, реализующий многопоточный алгоритм Дейкстры.
          </p>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Конструктор:</p>
          <ul style={{ marginLeft: '30px', marginBottom: '20px', lineHeight: '1.8' }}>
            <li><code>ParallelDijkstra(Graph graph, int threadCount = 0)</code> - создает экземпляр алгоритма</li>
          </ul>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Основной метод:</p>
          <ul style={{ marginLeft: '30px', marginBottom: '20px', lineHeight: '1.8' }}>
            <li><code>FindShortestPaths(int sourceVertex)</code> - находит кратчайшие пути от заданной вершины до всех остальных</li>
          </ul>
          <p style={{ marginTop: '20px', marginBottom: '15px', fontWeight: 'bold' }}>Ключевой метод параллельной обработки:</p>
          <CodeBlock code={processVertexCode} language="csharp" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ marginTop: '40px' }}
        >
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '15px' }}>
            3. ConcurrentPriorityQueue&lt;TKey, TPriority&gt;
          </h3>
          <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
            Потокобезопасная очередь с приоритетом для управления вершинами, ожидающими обработки.
          </p>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Особенности:</p>
          <ul style={{ marginLeft: '30px', lineHeight: '1.8' }}>
            <li>Использует блокировку для обеспечения потокобезопасности</li>
            <li>Поддерживает обновление приоритета существующих элементов</li>
            <li>Автоматически удаляет устаревшие записи</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          style={{ marginTop: '40px' }}
        >
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '15px' }}>
            4. ShortestPathResult
          </h3>
          <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
            Класс, содержащий результаты поиска кратчайших путей.
          </p>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Свойства:</p>
          <ul style={{ marginLeft: '30px', marginBottom: '20px', lineHeight: '1.8' }}>
            <li><code>SourceVertex</code> - начальная вершина</li>
            <li><code>Distances</code> - словарь расстояний от источника до каждой вершины</li>
            <li><code>Previous</code> - словарь предыдущих вершин для восстановления пути</li>
          </ul>
          <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Методы:</p>
          <ul style={{ marginLeft: '30px', lineHeight: '1.8' }}>
            <li><code>GetDistance(int targetVertex)</code> - возвращает кратчайшее расстояние до целевой вершины</li>
            <li><code>GetPath(int targetVertex)</code> - возвращает список вершин, образующих кратчайший путь</li>
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}

export default Architecture

