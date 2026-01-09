import { ShieldCheck } from 'lucide-react';

// Substitua "NomeDoSeuBot" pelo nome de usuário real do seu bot, começando com @
const TELEGRAM_LINK = "https://t.me/kstreambr?text=Ol%C3%A1!%20Desejo%20testar%20a%20plataforma." 

export default function Retention() {
  return (
    <section className="py-32 px-4 bg-[#0E0E0E] font-['Arial'] border-t border-zinc-900/50">
      <div className="max-w-4xl mx-auto text-center">
        {/* Ícone de Segurança/Garantia */}
        <div className="flex justify-center mb-8">
          <div className="p-4 rounded-full bg-gradient-to-br from-[#8A00AD]/10 to-[#1BA6EC]/10 border border-[#1BA6EC]/20">
            <ShieldCheck className="w-10 h-10 text-[#1BA6EC]" />
          </div>
        </div>

        {/* Título Impactante */}
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Ainda está na dúvida?
          <br />
          <span className="bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent">
            Teste sem compromisso.
          </span>
        </h2>

        {/* Texto de Apoio */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Nós confiamos tanto no KStream que oferecemos um teste de qualidade. Teste agora, use à vontade por até 3 horas, depois efetive o seu cadastro conosco.
        </p>

        {/* Botão de Ação Principal */}
        <div className="flex flex-col items-center gap-4">
          {/* BOTÃO AGORA É UM LINK QUE DIRECIONA PARA O TELEGRAM */}
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-12 py-5 rounded-full bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] text-white text-base font-bold tracking-widest uppercase hover:opacity-90 transition-all transform hover:scale-105 shadow-2xl shadow-[#8A00AD]/20"
          >
            TESTAR AGORA
          </a>
          
          {/* TEXTO DE REASSEGURAMENTO ATUALIZADO */}
          <p className="text-zinc-600 text-sm">
            Compra 100% segura. Suporte diário.
          </p>
        </div>
      </div>
    </section>
  );
}