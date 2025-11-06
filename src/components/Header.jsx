import React from 'react'
import { motion } from 'framer-motion'
import { FaRocket, FaCode } from 'react-icons/fa'
import './Header.css'

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="header"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="header-icon"
      >
        <FaRocket />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="header-title"
      >
        Многопоточная система поиска кратчайших путей
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="header-subtitle"
      >
        Параллельная реализация алгоритма Дейкстры с динамической балансировкой нагрузки
      </motion.p>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100px" }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="header-underline"
      />
    </motion.header>
  )
}

export default Header

