export default function Navbar() {

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-none font-['Arial']">
      {/* Container da Nav: 
        - Padding horizontal (px-4) agora se aplica ao mobile.
        - Padding desktop (md:pl-6 md:pr-2) só se aplica em telas médias ou maiores.
        - Ajuste de largura para mobile (w-full max-w-[90vw]) e desktop (md:w-auto).
      */}
      <nav className="pointer-events-auto bg-[#0E0E0E] py-4 px-4 md:pl-6 md:pr-2 w-full max-w-[90vw] md:w-auto rounded-full flex items-center shadow-2xl border-[0.5px] border-white/20">
        
        {/* --- NAV DESKTOP (Sem alterações) --- */}
        <div className="hidden md:flex items-center gap-16">
          {/* Logo KStream */}
          <div className="flex items-center flex-shrink-0">
            <span className="flex items-center justify-center bg-white text-[#0E0E0E] h-[26px] w-[26px] rounded-[4px] mr-1.5 font-bold text-[20px] leading-none">
              K
            </span>
            <span className="text-white text-[20px] leading-none pt-[3px]">stream</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-[13px] font-normal text-white">
            <a href="#platforms" className="hover:opacity-80 transition-opacity">Plataformas</a>
            <a href="#catalog" className="hover:opacity-80 transition-opacity">Catálogo</a>
            <a href="#plans" className="hover:opacity-80 transition-opacity">Planos</a>
          </div>

          {/* Botão Desktop */}
          <div className="flex-shrink-0">
            <a
              href="#plans"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] text-white text-[11.6px] font-extrabold uppercase hover:opacity-90 transition-opacity border-[1.5px] border-white"
            >
              ASSINAR AGORA
            </a>
          </div>
        </div>

        {/* --- NAV MOBILE (MODIFICADO) --- */}
        {/* - Substituído o botão de Menu por um link "ASSINAR AGORA".
          - `justify-between` empurra o logo e o botão para as pontas.
        */}
        <div className="flex md:hidden items-center justify-between w-full">
          
          {/* Logo Mobile (Estilo do desktop, mas menor) */}
          <div className="flex items-center flex-shrink-0">
            <span className="flex items-center justify-center bg-white text-[#0E0E0E] h-[22px] w-[22px] rounded-[4px] mr-1.5 font-bold text-[18px] leading-none">
              K
            </span>
            <span className="text-white text-[18px] leading-none pt-[2px]">stream</span>
          </div>

          {/* Botão Mobile (Estilo do desktop, mas menor) */}
          <div className="flex-shrink-0">
            <a
              href="#plans"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] text-white text-[10px] font-extrabold uppercase hover:opacity-90 transition-opacity border-[1px] border-white"
            >
              ASSINAR AGORA
            </a>
          </div>

        </div>
      </nav>
    </div>
  );
}