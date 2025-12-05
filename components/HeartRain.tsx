import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeartRain: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    const heartCount = 30;
    const newHearts = Array.from({ length: heartCount }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 0] }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
          style={{
            left: `${heart.left}%`,
            position: 'absolute',
            fontSize: `${Math.random() * 20 + 10}px`,
            color: Math.random() > 0.5 ? '#FF69B4' : '#FF0000', // Pink or Red
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
};

export default HeartRain;