import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import './App.css';

function App() {
  const [step, setStep] = useState(1);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 30, scale: 0.98 },
    in: { opacity: 1, y: 0, scale: 1 },
    out: { opacity: 0, y: -30, scale: 0.98 }
  };

  const pageTransition = {
    type: "spring",
    damping: 25,
    stiffness: 200
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        
        {/* ЭКРАН 1: Приглашение */}
        {step === 1 && (
          <motion.div 
            key="step1"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
            className="card"
          >
            <div className="icon-header">🚲</div>
            <h1>Привет!</h1>
            <p>Как насчет того, чтобы поймать ветер, выпить вкусный кофе и устроить классную велопрогулку? 😉</p>
            
            <div className="buttons-column">
              <button className="primary-btn" onClick={() => setStep(3)}>Я за! Погнали 🔥</button>
              <button className="secondary-btn" onClick={() => setStep(2)}>А куда поедем? 🗺️</button>
              <button className="secondary-btn" onClick={() => setStep(4)}>У меня лапки (нет велика) 🐾</button>
            </div>
          </motion.div>
        )}

        {/* ЭКРАН 2: Маршрут */}
        {step === 2 && (
          <motion.div 
            key="step2"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
            className="card"
          >
            <div className="icon-header">🗺️</div>
            <h1>Куда едем?</h1>
            <p>Можно рвануть в парк подышать лесом, или неспеша прокатиться по красивой набережной! Маршрут выберем вместе.</p>
            <div className="buttons-column">
              <button className="primary-btn" onClick={() => setStep(3)}>Отличный план, я за! 🔥</button>
              <button className="back-btn" onClick={() => setStep(1)}>← Назад</button>
            </div>
          </motion.div>
        )}

        {/* ЭКРАН 3: Успех! */}
        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className="card success-card"
          >
            <Confetti 
              width={windowSize.width} height={windowSize.height} 
              recycle={false} numberOfPieces={250} gravity={0.15}
              colors={['#3498db', '#2ecc71', '#f1c40f', '#e74c3c', '#9b59b6']}
            />
            <div className="icon-header">🎉</div>
            <h1>Ура-а!</h1>
            <p>Прекрасный выбор! Напиши мне в мессенджер, что ты в деле, и мы обо всем договоримся! 💬</p>
          </motion.div>
        )}

        {/* ЭКРАН 4: Лапки */}
        {step === 4 && (
          <motion.div 
            key="step4"
            initial="initial" animate="in" exit="out"
            variants={pageVariants} transition={pageTransition}
            className="card"
          >
            <div className="icon-header">🐾</div>
            <h1>Без паники!</h1>
            <p>Вообще не проблема. Найдем прокат на месте. Главное — компания!</p>
            <div className="buttons-column">
              <button className="primary-btn" onClick={() => setStep(3)}>Тогда погнали! 🔥</button>
              <button className="back-btn" onClick={() => setStep(1)}>← Назад</button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default App;