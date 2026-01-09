import { Smartphone, Apple } from 'lucide-react';

export default function Download() {
  return (
    <section className="py-20 px-4 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative z-10 max-w-xs mx-auto">
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-3xl p-4 border border-zinc-700 shadow-2xl">
                <div className="bg-zinc-950 rounded-2xl overflow-hidden">
                  <div className="h-8 bg-zinc-900 flex items-center justify-center">
                    <div className="w-20 h-4 bg-zinc-800 rounded-full"></div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="w-full h-48 bg-gradient-to-br from-blue-900 to-cyan-900 rounded-xl"></div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-16 bg-zinc-800 rounded-lg"></div>
                      <div className="h-16 bg-zinc-800 rounded-lg"></div>
                      <div className="h-16 bg-zinc-800 rounded-lg"></div>
                    </div>
                    <div className="w-full h-24 bg-zinc-800 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl"></div>
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Para curtir{' '}
              <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                de onde quiser
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Baixe o app e leve seu entretenimento para qualquer lugar
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="flex items-center justify-center gap-3 px-6 py-4 bg-black text-white rounded-xl hover:bg-zinc-900 transition-all border border-zinc-800">
                <Apple size={32} />
                <div className="text-left">
                  <div className="text-xs text-gray-400">Baixar na</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </button>

              <button className="flex items-center justify-center gap-3 px-6 py-4 bg-black text-white rounded-xl hover:bg-zinc-900 transition-all border border-zinc-800">
                <Smartphone size={32} />
                <div className="text-left">
                  <div className="text-xs text-gray-400">Disponível no</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <span>7 dias de garantia de reembolso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
