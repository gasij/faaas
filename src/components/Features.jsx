import React from 'react'
import { motion } from 'framer-motion'
import Section from './Section'
import { FaRocket, FaBalanceScale, FaShieldAlt, FaExpand, FaDownload } from 'react-icons/fa'

const Features = () => {
  const features = [
    {
      icon: <FaRocket />,
      title: "Многопоточность",
      description: "Эффективное распараллеливание вычислений на многоядерных системах"
    },
    {
      icon: <FaBalanceScale />,
      title: "Динамическая балансировка",
      description: "Автоматическое распределение работы между потоками"
    },
    {
      icon: <FaShieldAlt />,
      title: "Потокобезопасность",
      description: "Корректная работа при конкурентном обновлении данных"
    },
    {
      icon: <FaExpand />,
      title: "Масштабируемость",
      description: "Поддержка графов любого размера"
    },
    {
      icon: <FaDownload />,
      title: "Автономность",
      description: "Готовый исполняемый файл, не требующий установки .NET Runtime"
    }
  ]

  return (
    <Section title="Основные возможности">
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '25px',
        marginTop: '30px'
      }}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ 
              scale: 1.05,
              y: -10,
              transition: { duration: 0.2 }
            }}
          style={{
            background: 'var(--gradient-1)',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(102, 126, 234, 0.3)'
          }}
          >
            <div style={{
              position: 'absolute',
              top: '-50%',
              right: '-50%',
              width: '200%',
              height: '200%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />
            <div style={{
              fontSize: '3rem',
              marginBottom: '20px',
              filter: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.5))'
            }}>
              {feature.icon}
            </div>
            <h4 style={{
              fontSize: '1.3rem',
              marginBottom: '15px',
              color: 'white',
              fontWeight: 'bold'
            }}>
              ✅ {feature.title}
            </h4>
            <p style={{
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.6',
              fontSize: '1rem'
            }}>
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export default Features

