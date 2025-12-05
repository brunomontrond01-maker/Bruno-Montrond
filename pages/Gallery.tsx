import React from 'react';
import Layout from '../components/Layout';
import { Album } from '../types';
import { motion } from 'framer-motion';

const albums: Album[] = [
  {
    id: 'nos-dois',
    title: 'Nós Dois',
    photos: [
      {
        url: 'https://i.ibb.co/nq0tHBk4/1759280246797.jpg',
        caption: 'A gente fica lindo juntinho!'
      }
    ]
  },
  {
    id: 'meu-amor',
    title: 'Simplesmente Meu Amor',
    photos: [
      {
        url: 'https://i.ibb.co/gbp52PD5/IMG-20250716-202925-035.jpg',
        caption: 'Você é perfeita do jeitinho que é.'
      },
      {
        url: 'https://i.ibb.co/W4GWLfJT/IMG-20251109-005512-890.jpg',
        caption: 'Sempre tão linda.'
      },
      {
        url: 'https://i.ibb.co/1Y1T1bGb/IMG-20251113-204804-296.jpg',
        caption: 'Você sempre me encanta.'
      },
      {
        url: 'https://i.ibb.co/8LpDKLKV/IMG-20251028-210346-984.jpg',
        caption: 'Sua beleza me deixa sem palavras.'
      }
    ]
  },
  {
    id: 'fofura',
    title: 'Sua Fofura',
    photos: [
      {
        url: 'https://i.ibb.co/kgV7kHLS/IMG-20250823-230446-629.jpg',
        caption: 'Eu amo a sua fofura.'
      },
      {
        url: 'https://i.ibb.co/rKVyJRKR/IMG-20251028-210435-277.jpg',
        caption: 'Você é cheia de alegria e energia.'
      }
    ]
  },
  {
    id: 'olhos',
    title: 'Seus Olhos',
    photos: [
      {
        url: 'https://i.ibb.co/DDCyJ4ZH/IMG-20250716-202817-818.jpg',
        caption: 'Um brilho contagiante.'
      },
      {
        url: 'https://i.ibb.co/NgsL6GD4/IMG-20251015-192932-957.jpg',
        caption: 'Seus olhos têm uma luz única.'
      }
    ]
  }
];

const Gallery: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-12">
        <div className="text-center mb-8">
          <h2 className="font-script text-5xl text-love-purple mb-2">Nossas Memórias</h2>
          <p className="text-gray-500">Cada foto conta um pedaço da nossa história.</p>
        </div>

        {albums.map((album, albumIndex) => (
          <motion.div 
            key={album.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: albumIndex * 0.1 }}
            className="bg-white rounded-3xl shadow-lg overflow-hidden border border-pink-100"
          >
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                📂 {album.title}
              </h3>
            </div>
            
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {album.photos.map((photo, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-xl shadow-md bg-gray-50">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={photo.url} 
                      alt={photo.caption} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                    <p className="text-white text-center font-medium text-sm md:text-base">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Layout>
  );
};

export default Gallery;