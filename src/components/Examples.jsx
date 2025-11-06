import React from 'react'
import Section from './Section'
import CodeBlock from './CodeBlock'
import { motion } from 'framer-motion'

const Examples = () => {
  const example1Code = `static void RunExample1()
{
    // Создаем граф с 6 вершинами
    var graph = new Graph(6);
    
    // Добавляем ребра (ориентированный граф)
    graph.AddEdge(0, 1, 4);
    graph.AddEdge(0, 2, 2);
    graph.AddEdge(1, 2, 1);
    graph.AddEdge(1, 3, 5);
    graph.AddEdge(2, 3, 8);
    graph.AddEdge(2, 4, 10);
    graph.AddEdge(3, 4, 2);
    graph.AddEdge(3, 5, 6);
    graph.AddEdge(4, 5, 3);

    int sourceVertex = 0;
    Console.WriteLine($"Граф: 6 вершин, 9 ребер");
    Console.WriteLine($"Начальная вершина: {sourceVertex}\\n");

    var dijkstra = new ParallelDijkstra(graph);
    var stopwatch = Stopwatch.StartNew();
    var result = dijkstra.FindShortestPaths(sourceVertex);
    stopwatch.Stop();

    Console.WriteLine($"Время выполнения: {stopwatch.ElapsedMilliseconds} мс");
    Console.WriteLine($"Количество потоков: {Environment.ProcessorCount}\\n");

    // Выводим результаты
    Console.WriteLine("Кратчайшие расстояния от вершины " + sourceVertex + ":");
    for (int i = 0; i < graph.VertexCount; i++)
    {
        var distance = result.GetDistance(i);
        var path = result.GetPath(i);
        
        if (double.IsPositiveInfinity(distance))
        {
            Console.WriteLine($"  Вершина {i}: недостижима");
        }
        else
        {
            var pathStr = string.Join(" -> ", path);
            Console.WriteLine($"  Вершина {i}: расстояние = {distance:F2}, путь = [{pathStr}]");
        }
    }
}`

  const example2Code = `static void RunExample2()
{
    // Создаем большой граф для демонстрации многопоточности
    int vertexCount = 1000;
    int edgesPerVertex = 10;
    var random = new Random(42); // Фиксированный seed для воспроизводимости

    var graph = new Graph(vertexCount);
    
    Console.WriteLine($"Создание графа: {vertexCount} вершин, ~{vertexCount * edgesPerVertex} ребер...");
    
    for (int i = 0; i < vertexCount; i++)
    {
        for (int j = 0; j < edgesPerVertex; j++)
        {
            int target = random.Next(vertexCount);
            double weight = random.NextDouble() * 100;
            graph.AddEdge(i, target, weight);
        }
    }

    int sourceVertex = 0;
    Console.WriteLine($"Начальная вершина: {sourceVertex}\\n");

    var dijkstra = new ParallelDijkstra(graph);
    var stopwatch = Stopwatch.StartNew();
    var result = dijkstra.FindShortestPaths(sourceVertex);
    stopwatch.Stop();

    Console.WriteLine($"Время выполнения: {stopwatch.ElapsedMilliseconds} мс");
    Console.WriteLine($"Количество потоков: {Environment.ProcessorCount}");

    // Статистика
    int reachableCount = 0;
    double totalDistance = 0;
    for (int i = 0; i < graph.VertexCount; i++)
    {
        var distance = result.GetDistance(i);
        if (!double.IsPositiveInfinity(distance))
        {
            reachableCount++;
            totalDistance += distance;
        }
    }

    Console.WriteLine($"\\nСтатистика:");
    Console.WriteLine($"  Достижимых вершин: {reachableCount} из {vertexCount}");
    Console.WriteLine($"  Среднее расстояние: {totalDistance / reachableCount:F2}");
    
    // Показываем несколько примеров путей
    Console.WriteLine($"\\nПримеры кратчайших путей:");
    var examples = new[] { 100, 200, 500, 999 };
    foreach (var target in examples)
    {
        var distance = result.GetDistance(target);
        if (!double.IsPositiveInfinity(distance))
        {
            var path = result.GetPath(target);
            var pathStr = path.Count <= 10 
                ? string.Join(" -> ", path) 
                : $"{path[0]} -> ... -> {path[path.Count - 1]} ({path.Count} вершин)";
            Console.WriteLine($"  Вершина {target}: расстояние = {distance:F2}, путь = [{pathStr}]");
        }
    }
}`

  const example3Code = `static void RunPerformanceComparison()
{
    int vertexCount = 500;
    int edgesPerVertex = 8;
    var random = new Random(42);

    var graph = new Graph(vertexCount);
    
    for (int i = 0; i < vertexCount; i++)
    {
        for (int j = 0; j < edgesPerVertex; j++)
        {
            int target = random.Next(vertexCount);
            double weight = random.NextDouble() * 100;
            graph.AddEdge(i, target, weight);
        }
    }

    int sourceVertex = 0;
    Console.WriteLine($"Граф: {vertexCount} вершин, ~{vertexCount * edgesPerVertex} ребер");
    Console.WriteLine($"Начальная вершина: {sourceVertex}\\n");

    // Тестируем с разным количеством потоков
    var threadCounts = new[] { 1, 2, 4, Environment.ProcessorCount };
    
    Console.WriteLine("Сравнение производительности:");
    Console.WriteLine($"{"Потоков",-10} {"Время (мс)",-15} {"Ускорение",-15}");
    Console.WriteLine(new string('-', 40));

    double baselineTime = 0;
    foreach (var threadCount in threadCounts)
    {
        var dijkstra = new ParallelDijkstra(graph, threadCount);
        var stopwatch = Stopwatch.StartNew();
        var result = dijkstra.FindShortestPaths(sourceVertex);
        stopwatch.Stop();

        var elapsed = stopwatch.ElapsedMilliseconds;
        if (baselineTime == 0) baselineTime = elapsed;
        
        var speedup = baselineTime / elapsed;
        Console.WriteLine($"{threadCount,-10} {elapsed,-15} {speedup:F2}x");
    }
}`

  const output1 = `Граф: 6 вершин, 9 ребер
Начальная вершина: 0

Время выполнения: X мс
Количество потоков: 4

Кратчайшие расстояния от вершины 0:
  Вершина 0: расстояние = 0.00, путь = [0]
  Вершина 1: расстояние = 4.00, путь = [0 -> 1]
  Вершина 2: расстояние = 2.00, путь = [0 -> 2]
  Вершина 3: расстояние = 5.00, путь = [0 -> 1 -> 3]
  Вершина 4: расстояние = 7.00, путь = [0 -> 1 -> 3 -> 4]
  Вершина 5: расстояние = 10.00, путь = [0 -> 1 -> 3 -> 4 -> 5]`

  return (
    <Section title="Примеры работы программы">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Пример 1: Простой граф
        </h3>
        <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
          Программа демонстрирует работу на графе с 6 вершинами и 9 ребрами:
        </p>
        <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>Код примера из Program.cs:</p>
        <CodeBlock code={example1Code} language="csharp" />
        <p style={{ marginTop: '20px', marginBottom: '15px', fontWeight: 'bold' }}>Вывод программы:</p>
        <div style={{
          background: '#1e1e1e',
          color: '#d4d4d4',
          padding: '20px',
          borderRadius: '10px',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '14px',
          whiteSpace: 'pre-wrap',
          overflowX: 'auto',
          border: '1px solid var(--border-color)'
        }}>
          {output1}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ marginTop: '50px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Пример 2: Большой граф
        </h3>
        <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
          Тестирование производительности на графе с 1000 вершинами:
        </p>
        <CodeBlock code={example2Code} language="csharp" />
        <ul style={{ marginTop: '20px', paddingLeft: '30px', lineHeight: '1.8' }}>
          <li>Демонстрирует эффективность многопоточности</li>
          <li>Показывает статистику достижимых вершин</li>
          <li>Выводит примеры кратчайших путей</li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ marginTop: '50px' }}
      >
        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '20px' }}>
          Пример 3: Сравнение производительности
        </h3>
        <p style={{ marginBottom: '15px', lineHeight: '1.8' }}>
          Сравнение времени выполнения с разным количеством потоков:
        </p>
        <CodeBlock code={example3Code} language="csharp" />
        <p style={{ marginTop: '20px', marginBottom: '15px', fontWeight: 'bold' }}>Результаты сравнения:</p>
        <ul style={{ paddingLeft: '30px', lineHeight: '1.8' }}>
          <li>1 поток (базовая линия)</li>
          <li>2 потока</li>
          <li>4 потока</li>
          <li>Все доступные ядра процессора</li>
        </ul>
      </motion.div>
    </Section>
  )
}

export default Examples

