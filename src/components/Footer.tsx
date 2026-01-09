import { Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // (AJUSTADO) Padding top reduzido para mobile
    <footer className="bg-[#0E0E0E] border-t border-zinc-900 pt-16 md:pt-20 pb-8 px-4 font-['Arial']">
      <div className="max-w-[1240px] mx-auto">
        
        {/* (AJUSTADO) Grid: 'grid-cols-2' para mobile, 'md:grid-cols-3' para desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-24 mb-16">
          
          {/* Coluna 1: Logo e Slogan (AJUSTADO) 'col-span-2' para mobile */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-2xl font-bold bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent mb-6">
              Kstream
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Televisão ilimitada, como você nunca viu. Milhares de conteúdos em um só lugar.
            </p>
          </div>

          {/* Coluna 2: Navegação Rápida (Agora na 1ª col mobile, 2ª linha) */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Navegação</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li>
                <a href="#platforms" className="hover:text-white transition-colors">Plataformas</a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">Catálogo</a>
              </li>
              <li>
                <a href="#plans" className="hover:text-white transition-colors">Planos</a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Siga-nos (Agora na 2ª col mobile, 2ª linha) */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Siga-nos</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/kstream.br"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800 hover:border-zinc-700"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Barra Inferior - Copyright */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
          <p>&copy; 2015 Kstream. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">
            Feito com <span className="text-[#8A00AD]">♥</span> para você assistir melhor.
          </p>
        </div>
      </div>
    </footer>
  );
}