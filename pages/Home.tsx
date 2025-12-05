import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image, Calendar, MessageCircleHeart, Star } from 'lucide-react';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  return (
    <Layout>
      <div className="text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-script text-6xl md:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 p-2">
            Feliz Aniversário, Hailine!
          </h1>
          <p className="mt-4 text-xl text-gray-600 font-light">
            Para a mulher que transformou minha vida em um sonho.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Link to="/gallery">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-pink-100 flex flex-col items-center hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="bg-purple-100 p-4 rounded-full mb-4 group-hover:bg-purple-200 transition-colors">
                <Image className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Nossa Galeria</h3>
              <p className="text-gray-500 text-sm mt-2">Momentos que guardo no coração.</p>
            </motion.div>
          </Link>

          <Link to="/timeline">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-pink-100 flex flex-col items-center hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="bg-pink-100 p-4 rounded-full mb-4 group-hover:bg-pink-200 transition-colors">
                <Calendar className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Nossa História</h3>
              <p className="text-gray-500 text-sm mt-2">Datas que mudaram meu mundo.</p>
            </motion.div>
          </Link>
          
          <Link to="/messages" className="md:col-span-2">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-white hover:shadow-xl transition-all cursor-pointer"
            >
              <MessageCircleHeart className="w-10 h-10 mb-2" />
              <h3 className="text-2xl font-bold">Mensagens de Amor</h3>
              <p className="text-pink-100 text-sm mt-2">Palavras que vêm da alma.</p>
            </motion.div>
          </Link>
        </div>

        <div className="mt-12 bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-white">
          <div className="flex justify-center mb-4">
            <Star className="text-yellow-400 fill-current w-6 h-6" />
            <Star className="text-yellow-400 fill-current w-6 h-6 mx-2" />
            <Star className="text-yellow-400 fill-current w-6 h-6" />
          </div>
          <p className="text-lg italic font-serif text-gray-700">
            "Você ilumina meus dias só por existir. Obrigado por ser meu amor, minha alegria e minha melhor escolha."
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Home;