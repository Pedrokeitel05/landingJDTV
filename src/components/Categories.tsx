import { useState } from 'react';

const categories = [
  {
    name: 'FILMES',
    image: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534406/os_enforcados_irrhnc.png',
  },
  {
    name: 'DORAMAS',
    image: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534606/Descendants_of_the_Sun_pbvmxp.jpg',
  },
  {
    name: 'SÉRIES',
    image: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534532/adoslecente_atc2me.jpg',
  },
  {
    name: 'ANIMES',
    image: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534671/Attack_on_Titan_zzort3.jpg',
  },
  {
    name: 'REALITY',
    image: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534864/bbb_chyvon.jpg',
  },
  {
    name: 'DOCUMENTÁRIOS',
    image: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534922/The_Social_Dilemma_ea9sim.webp',
  },
];

export default function Categories() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="catalog" className="py-32 px-4 bg-[#0E0E0E] font-['Arial']">
      <div className="max-w-[1240px] mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <p className="text-[#666666] text-[13px] font-bold tracking-[0.2em] mb-4 uppercase">
            VOCÊ ECONOMIZA MUITO
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Fique por dentro das suas
            <br />
            <span className="bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent">
              séries e filmes favoritos.
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            No KStream você terá acesso a mais de 80.000 conteúdos, tudo em uma única plataforma.
          </p>
        </div>

        {/* Galeria Acordeão */}
        <div className="flex h-[500px] md:h-[600px] w-full gap-0 overflow-hidden">
          {categories.map((category, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              // Mudei de flex-[3] para flex-[1.5] para uma expansão mais sutil
              className={`relative h-full transition-all duration-500 ease-in-out overflow-hidden cursor-pointer
                ${hoveredIndex === index ? 'flex-[1.8]' : 'flex-1'}
                ${hoveredIndex !== null && hoveredIndex !== index ? 'brightness-50' : 'brightness-100'}
              `}
            >
              {/* Imagem de Fundo */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out"
                style={{
                  backgroundImage: `url(${category.image})`,
                  // Reduzi o zoom no hover também
                  transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1.0)',
                }}
              />
              
              {/* Gradiente Overlay para legibilidade do texto */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 hover:opacity-40 transition-opacity duration-500" />

              {/* Texto da Categoria */}
              <div className="absolute bottom-8 left-0 right-0 text-center z-10 px-2">
                <h3 className="text-white font-bold text-xs md:text-sm tracking-[0.2em] uppercase whitespace-nowrap">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
        {/* Linha colorida inferior decorativa */}
        <div className="h-1 w-full bg-gradient-to-r from-[#8A00AD] via-[#ffffff] to-[#1BA6EC] mt-1 opacity-80"></div>
      </div>
    </section>
  );
}