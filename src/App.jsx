import React from 'react'
import { motion } from 'framer-motion'
import AnimatedBackground from './components/AnimatedBackground'
import Header from './components/Header'
import Description from './components/Description'
import WhyMultithreaded from './components/WhyMultithreaded'
import Features from './components/Features'
import Architecture from './components/Architecture'
import Algorithm from './components/Algorithm'
import Comparison from './components/Comparison'
import Usage from './components/Usage'
import Examples from './components/Examples'
import TechnicalDetails from './components/TechnicalDetails'
import Conclusion from './components/Conclusion'
import './App.css'

function App() {
  return (
    <div className="app">
      <AnimatedBackground />
      <Header />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="content-wrapper"
      >
        <Description />
        <WhyMultithreaded />
        <Features />
        <Architecture />
        <Algorithm />
        <Comparison />
        <Usage />
        <Examples />
        <TechnicalDetails />
        <Conclusion />
      </motion.div>
    </div>
  )
}

export default App

