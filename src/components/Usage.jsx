import React from 'react'
import Section from './Section'
import CodeBlock from './CodeBlock'
import { motion } from 'framer-motion'

const Usage = () => {
  const usageCode = `using ShortestPathParallel;

// Создание графа
var graph = new Graph(6);
graph.AddEdge(0, 1, 4);
graph.AddEdge(0, 2, 2);
graph.AddEdge(1, 2, 1);
graph.AddEdge(1, 3, 5);
graph.AddEdge(2, 3, 8);
graph.AddEdge(3, 4, 2);
graph.AddEdge(3, 5, 6);
graph.AddEdge(4, 5, 3);

// Создание алгоритма (можно указать количество потоков)
var dijkstra = new ParallelDijkstra(graph); // Использует все доступные ядра
// или
var dijkstra = new ParallelDijkstra(graph, 4); // Использует 4 потока

// Поиск кратчайших путей
int sourceVertex = 0;
var result = dijkstra.FindShortestPaths(sourceVertex);

// Получение результатов
for (int i = 0; i < graph.VertexCount; i++)
{
    double distance = result.GetDistance(i);
    List<int> path = result.GetPath(i);
    
    if (double.IsPositiveInfinity(distance))
    {
        Console.WriteLine($"Вершина {i}: недостижима");
    }
    else
    {
        Console.WriteLine($"Вершина {i}: расстояние = {distance}, путь = [{string.Join(" -> ", path)}]");
    }
}`

  const runCode = `# Через исполняемый файл
ShortestPathParallel.exe

# Через .NET CLI
dotnet run

# Сборка и запуск
dotnet build
dotnet run`

  return (
    <Section title="Использование">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Запуск программы
        </h3>
        <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Через исполняемый файл:</p>
        <CodeBlock code="ShortestPathParallel.exe" language="text" />
        <p style={{ marginTop: '20px', marginBottom: '15px', fontWeight: 'bold' }}>Через .NET CLI:</p>
        <CodeBlock code={runCode} language="bash" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ marginTop: '40px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Программное использование
        </h3>
        <CodeBlock code={usageCode} language="csharp" />
      </motion.div>
    </Section>
  )
}

export default Usage

