import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const sportsImages = [
  {
    src: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762533463/BRASSILEIR%C3%83O_wj2xrl.png',
    alt: 'Brasileirão'
  },
  {
    src: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762533463/libertadores_omfjqi.png',
    alt: 'Libertadores'
  },
  {
    src: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762533462/champions_qaotzy.png',
    alt: 'Champions League'
  }
];

export default function SportsCarousel() {
  return (
    <section className="py-20 px-4 bg-[#0E0E0E] font-['Arial']">
      <div className="max-w-[1240px] mx-auto">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Acompanhe seu
            <br />
            campeonato ou{' '}
            {/* Gradiente Roxo -> Azul Padronizado */}
            <span className="bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent">
              time
              <br />
              favorito.
            </span>
          </h2>
          <p className="text-gray-400 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">
            Com o KStream você não perde um lance. Acompanhe seu time e seu campeonato favorito com nossa programação 24h por dia. Com o KStream você grita GOL antes do seu vizinho.
          </p>
        </div>

        {/* Carrossel */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="sports-swiper"
        >
          {sportsImages.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative group overflow-hidden rounded-sm h-[480px] border border-zinc-800/50">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}