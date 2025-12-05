import React from 'react';
import Layout from '../components/Layout';
import { TimelineEvent } from '../types';
import { motion } from 'framer-motion';
import { Heart, Gift, Star, PartyPopper } from 'lucide-react';

const events: TimelineEvent[] = [
  {
    date: '13/07/2024',
    title: 'O Pedido',
    description: 'O dia em que tomei coragem e pedi você em namoro.',
    icon: 'heart'
  },
  {
    date: '14/07/2024',
    title: 'O Sim',
    description: 'O dia em que você aceitou e nossa história começou oficialmente.',
    icon: 'party'
  },
  {
    date: '23/07/2024',
    title: 'Nosso Primeiro Beijo',
    description: 'Um momento mágico que nunca vou esquecer.',
    icon: 'kiss'
  },
  {
    date: '14/12',
    title: 'Seu Aniversário',
    description: 'O dia mais especial do ano, o dia que o mundo ganhou você.',
    icon: 'cake'
  },
  {
    date: '07/01',
    title: 'Meu Aniversário',
    description: 'Mais um ano de vida, agora mais feliz com você ao lado.',
    icon: 'star'
  }
];

const getIcon = (type: any) => {
  switch(type) {
    case 'heart': return <Heart className="w-6 h-6 text-white" />;
    case 'party': return <PartyPopper className="w-6 h-6 text-white" />;
    case 'cake': return <Gift className="w-6 h-6 text-white" />;
    case 'star': return <Star className="w-6 h-6 text-white" />;
    case 'kiss': return <Heart className="w-6 h-6 text-white fill-current" />;
    default: return <Heart className="w-6 h-6 text-white" />;
  }
};

const Timeline: React.FC = () => {
  return (
    <Layout>
      <div className="mb-12 text-center">
        <h2 className="font-script text-5xl text-love-purple">Nossa Linha do Tempo</h2>
        <p className="text-gray-500 mt-2">Datas marcadas para sempre.</p>
      </div>

      <div className="relative container mx-auto px-4 py-6">
        {/* The Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-300 to-purple-300 rounded-full" />

        {events.map((event, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`flex items-center justify-between mb-12 w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
          >
            {/* Empty Space for alignment */}
            <div className="w-5/12" />

            {/* Icon Center */}
            <div className="z-10 bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-full shadow-lg border-4 border-white">
              {getIcon(event.icon)}
            </div>

            {/* Content Card */}
            <div className="w-5/12">
              <div className={`p-6 bg-white rounded-2xl shadow-lg border-b-4 border-pink-400 transform hover:scale-105 transition-transform ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <span className="inline-block px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm font-bold mb-2">
                  {event.date}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{event.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Layout>
  );
};

export default Timeline;