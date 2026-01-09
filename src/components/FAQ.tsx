import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    id: '01',
    question: 'Preciso de internet para assistir?',
    answer: 'Sim, você precisa de conexão com a internet para fazer streaming. Recomendamos uma conexão estável de pelo menos 10MB para qualidade HD e 30MB para 4K.',
  },
  {
    id: '02',
    question: 'Quais os canais e serviços eu terei acesso?',
    answer: 'Você terá acesso a mais de 10.000 canais ao vivo, incluindo esportes, filmes, notícias e infantis, além de um catálogo on-demand com mais de 80.000 títulos de filmes e séries das principais plataformas de streaming.',
  },
  {
    id: '03',
    question: 'Em quanto tempo recebo o acesso?',
    answer: 'O acesso é liberado imediatamente após a confirmação do pagamento. Você receberá um e-mail com seus dados de login e instruções de instalação.',
  },
  {
    id: '04',
    question: 'Preciso de um especialista para configurar?',
    answer: 'Não, a instalação é muito simples e pode ser feita por qualquer pessoa em poucos minutos. Fornecemos tutoriais passo a passo para todos os dispositivos compatíveis.',
  },
  {
    id: '05',
    question: 'Em quantos aparelhos posso utilizar?',
    answer: 'Dependendo do seu plano, você pode utilizar em até 4 telas simultaneamente. Consulte os detalhes de cada plano na seção de preços acima.',
  },
  {
    id: '06',
    question: 'Posso cancelar quando quiser?',
    answer: 'Sim, nossos planos mensais não possuem fidelidade. Você pode cancelar a qualquer momento através do seu painel de cliente sem multas ou taxas adicionais.',
  },
  {
    id: '07',
    question: 'Posso mudar meu plano quando quiser?',
    answer: 'Sim, você pode fazer upgrade ou downgrade do seu plano a qualquer momento. A alteração entrará em vigor no próximo ciclo de faturamento.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-4 bg-[#0E0E0E] font-['Arial']">
      <div className="max-w-4xl mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-20">
          <p className="text-[#666666] text-[13px] font-bold tracking-[0.2em] mb-4 uppercase">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Separamos algumas perguntas e respostas que podem te ajudar na sua decisão
          </p>
        </div>

        {/* Lista de Perguntas */}
        <div className="border-t border-zinc-800">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="border-b border-zinc-800">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-8">
                  {/* Cor do número alterada para azul claro (#1BA6EC) */}
                  <span className="text-lg md:text-xl font-bold text-[#1BA6EC]">
                    {faq.id}
                  </span>
                  <h3 className="text-lg md:text-2xl font-bold text-white group-hover:text-gray-300 transition-colors">
                    {faq.question}
                  </h3>
                </div>
                <div className="text-gray-400 ml-4 flex-shrink-0">
                  {openIndex === index ? (
                    <X size={24} />
                  ) : (
                    <Plus size={24} />
                  )}
                </div>
              </button>
              
              {/* Resposta */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-400 text-lg leading-relaxed pl-16 pr-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}