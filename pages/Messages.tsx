import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const messages = [
  {
    text: "Você ilumina meus dias só por existir. O seu sorriso é a razão do meu.",
    author: "Para Hailine"
  },
  {
    text: "Obrigado por ser meu amor, minha alegria e minha melhor escolha. Você me faz querer ser alguém melhor a cada dia.",
    author: "Seu namorado"
  },
  {
    text: "Cada momento contigo é especial. Não importa o que a gente faça, contanto que estejamos juntos.",
    author: "Com amor"
  },
  {
    text: "Feliz Aniversário, minha princesa! Que seu dia seja tão lindo e incrível quanto você é para mim.",
    author: "Beh"
  }
];

const Messages: React.FC = () => {
  return (
    <Layout>
      <div className="text-center mb-10">
        <h2 className="font-script text-5xl text-love-purple">Palavras do Coração</h2>
      </div>

      <div className="grid gap-8">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-8 rounded-2xl shadow-lg relative border border-purple-100 hover:shadow-xl transition-shadow"
          >
            <Quote className="absolute top-4 left-4 w-8 h-8 text-pink-200 fill-current rotate-180" />
            <div className="relative z-10 px-6">
              <p className="text-xl text-gray-700 font-light italic leading-relaxed text-center font-serif">
                "{msg.text}"
              </p>
              <div className="mt-6 flex justify-center">
                <div className="h-1 w-20 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"></div>
              </div>
              <p className="text-center mt-4 text-purple-600 font-bold text-sm uppercase tracking-wide">
                {msg.author}
              </p>
            </div>
            <Quote className="absolute bottom-4 right-4 w-8 h-8 text-pink-200 fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
         <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
         >
           <span className="text-6xl">❤️</span>
         </motion.div>
         <p className="mt-4 text-love-purple font-script text-2xl">Eu te amo muito!</p>
      </div>
    </Layout>
  );
};

export default Messages;