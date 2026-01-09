import { Check } from 'lucide-react';

// Gradiente padrão definido para reutilização
const standardGradient = 'bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC]';
const textGradient = 'bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent';

const plans = [
  {
    name: 'Plano Basic',
    period: 'Mensal',
    price: '29,90',
    originalPrice: null,
    features: [
      'Acesso em 1 tela',
      'Mais de 10.000 Canais e 80.000 Filmes e Séries.',
      'Tudo em SD/HD/FHD/4K',
      'Assista no Smartphone/Tablet/TV/TV BOX/Chromecast ou PC.',
      'Acesso mensal',
    ],
    highlighted: false,
    buttonStyle: 'bg-white text-black hover:bg-gray-200',
    checkoutLink: 'https://pay.cakto.com.br/k6ni6pm_646372',
  },
  {
    name: 'Plano Casal',
    period: 'Mensal',
    price: '59,90',
    originalPrice: '79,96', // Preço original adicionado
    features: [
      'Acesso em até 2 telas simultâneas',
      'Mais de 10.000 Canais e 80.000 Filmes e Séries.',
      'Tudo em FHD/4K',
      'Assista no Smartphone/Tablet/TV/TV BOX/Chromecast ou PC.',
      'Acesso mensal',
    ],
    highlighted: true, // Apenas este destacado
    badge: 'MAIS VENDIDO',
    buttonStyle: `${standardGradient} text-white hover:opacity-90`,
    checkoutLink: 'https://pay.cakto.com.br/vdci2ax_646414',
  },
  {
    name: 'Plano Família',
    period: 'Mensal',
    price: '109,90', // Alterado de 89,90 para 109,90
    originalPrice: '129,96', // Preço original adicionado
    features: [
      'Acesso em até 4 telas simultâneas',
      'Mais de 10.000 Canais e 80.000 Filmes e Séries.',
      'Tudo em FHD/4K',
      'Assista no Smartphone/Tablet/TV/TV BOX/Chromecast ou PC.',
      'Acesso mensal',
    ],
    highlighted: false, // Removido destaque deste
    badge: 'MELHOR CUSTO',
    buttonStyle: 'bg-white text-black hover:bg-gray-200', // Alterado para branco
    checkoutLink: 'https://pay.cakto.com.br/zbyu4hu_646421',
  },
];

const platformLogos = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Max_logo.svg/2560px-Max_logo.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Disney%2B_logo.svg/2560px-Disney%2B_logo.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Amazon_Prime_Video_logo.svg/2560px-Amazon_Prime_Video_logo.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Apple_TV_Plus_Logo.svg/2560px-Apple_TV_Plus_Logo.svg.png',
];

// (AJUSTADO) Função de ordem para mobile (Casal > Família > Básico)
const getOrderClassName = (index: number) => {
  switch (index) {
    case 0: // Plano Basic (original)
      return 'order-3 md:order-1'; // Mobile: 3º, Desktop: 1º
    case 1: // Plano Casal (original)
      return 'order-1 md:order-2'; // Mobile: 1º, Desktop: 2º
    case 2: // Plano Família (original)
      return 'order-2 md:order-3'; // Mobile: 2º, Desktop: 3º
    default:
      return '';
  }
};

export default function Plans() {
  return (
    // (AJUSTADO) Padding vertical para mobile
    <section id="plans" className="py-16 md:py-32 px-4 bg-[#0E0E0E] font-['Arial']">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center mb-20">
          <p className="text-[#666666] text-[13px] font-bold tracking-[0.2em] mb-4 uppercase">
            PLANOS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Escolha o{' '}
            <span className={textGradient}>
              seu plano
            </span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Com o KStream, você tem acesso a todos os canais abertos, pagos e streamings que ama. Você aproveita muito mais, por muito menos. Confira os planos abaixo:
          </p>
        </div>

        {/* (AJUSTADO) Adicionado 'flex flex-col' para mobile e 'md:grid' para desktop */}
        <div className="flex flex-col md:grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              // (AJUSTADO) Classes de 'order' adicionadas dinamicamente
              className={`relative p-8 rounded-2xl bg-[#141414] border flex flex-col transition-all duration-300 ${
                plan.highlighted ? 'border-[#1BA6EC] shadow-lg shadow-[#1BA6EC]/10' : 'border-zinc-800 hover:border-zinc-700'
              } ${getOrderClassName(index)}`} // <--- MUDANÇA AQUI
            >
              {plan.badge && (
                <div className="absolute top-8 right-8">
                  <span className={`px-4 py-1.5 rounded-full ${standardGradient} text-white text-xs font-bold uppercase tracking-wider`}>
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.period}</p>
                
                <div className="flex flex-col">
                  {plan.originalPrice && (
                    <span className="text-gray-500 text-sm line-through mb-1">
                      R$ {plan.originalPrice}
                    </span>
                  )}
                  <div className="flex items-baseline">
                    <span className="text-lg text-gray-400 mr-1">R$</span>
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-1">/mês</span>
                  </div>
                </div>
              </div>

              <a 
                href={plan.checkoutLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 rounded-full font-bold text-sm tracking-widest uppercase mb-8 transition-all text-center ${plan.buttonStyle}`}
              >
                ASSINAR AGORA
              </a>

              <div className="mb-8 p-4 bg-[#1A1A1A] rounded-xl">
                <div className="flex justify-between items-center mb-4 text-xs">
                  <span className="text-gray-300">Inclui:</span>
                  <span className={`font-bold ${textGradient}`}>+12 plataformas</span>
                </div>
                <div className="flex justify-between gap-2">
                  {platformLogos.map((logo, i) => (
                    <div key={i} className="bg-[#252525] p-1.5 rounded-md w-10 h-8 flex items-center justify-center">
                      <img src={logo} alt="Platform" className="max-w-full max-h-full object-contain brightness-0 invert opacity-70" />
                    </div>
                  ))}
                </div>
              </div>

              <ul className="space-y-4 mt-auto">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#8A00AD" />
                            <stop offset="100%" stopColor="#1BA6EC" />
                          </linearGradient>
                        </defs>
                        <path d="M20 6L9 17L4 12" stroke="url(#checkGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-gray-400 text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}