import React, { useEffect } from 'react';

export function VSLPlayer() {
  useEffect(() => {
    // Carrega o script do LiteVideo de forma assíncrona e otimizada
    // Isso garante que a página carregue rápido mesmo no 4G
    const scriptId = 'litevideo-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://app.litevideo.net/p.js';
      script.async = true; // Carregamento assíncrono para não travar a renderização
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="w-full max-w-[320px] sm:max-w-sm mx-auto">
      {/* 
        Container com proporção 9:16 exata para evitar pulos na tela (layout shift) 
        enquanto o vídeo carrega em conexões mais lentas como 4G.
      */}
      <div 
        className="relative w-full rounded-3xl overflow-hidden shadow-2xl bg-black aspect-[9/16] border-4 border-slate-100"
        dangerouslySetInnerHTML={{ 
          __html: '<lt-v2 v="61c297e1-9dc8-449e-a00f-a80f03381870" ar="9:16" p="ph=8&sc=0"></lt-v2>' 
        }}
      />
    </div>
  );
}
