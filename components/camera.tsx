"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Câmera ao vivo para o check-in. Não abre a galeria: a foto só pode ser tirada agora,
 * como no gymrats. (No app nativo isso fica ainda mais garantido.)
 */
export function Camera({ titulo, onFoto, onSemFoto, onFechar }: { titulo: string; onFoto: (dataUrl: string) => void; onSemFoto: () => void; onFechar: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [erro, setErro] = useState(false);
  const [foto, setFoto] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | undefined;
    const pedir = navigator.mediaDevices?.getUserMedia
      ? navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false })
      : Promise.reject(new Error("sem câmera"));
    pedir
      .then((s) => {
        stream = s;
        if (video.current) video.current.srcObject = s;
      })
      .catch(() => setErro(true));
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  function tirar() {
    const v = video.current;
    if (!v || !v.videoWidth) return;
    const c = document.createElement("canvas");
    const lado = Math.min(v.videoWidth, v.videoHeight);
    c.width = c.height = 720;
    c.getContext("2d")!.drawImage(v, (v.videoWidth - lado) / 2, (v.videoHeight - lado) / 2, lado, lado, 0, 0, 720, 720);
    setFoto(c.toDataURL("image/jpeg", 0.85));
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black text-white" role="dialog" aria-label={titulo}>
      <div className="flex items-center justify-between px-5 pb-3 pt-12">
        <button onClick={onFechar} aria-label="Fechar" className="text-3xl leading-none">×</button>
        <span className="font-syne text-lg font-bold">{titulo}</span>
        <span className="w-6" />
      </div>

      <div className="relative mx-5 aspect-square overflow-hidden rounded-[28px] bg-white/10">
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element -- foto local recém-tirada
          <img src={foto} alt="Sua foto de agora" className="size-full object-cover" />
        ) : erro ? (
          <div className="flex size-full flex-col items-center justify-center px-8 text-center">
            <p className="font-syne text-lg font-bold">Não deu para abrir a câmera</p>
            <p className="pt-2 font-lexend-exa text-[11px] text-white/60">Libere a câmera no navegador para o check-in valer no grupo.</p>
          </div>
        ) : (
          <video ref={video} autoPlay playsInline muted className="size-full -scale-x-100 object-cover" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[#CC0003] px-3 py-1 font-lexend-exa text-[10px] font-semibold">AO VIVO · {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span>
      </div>

      <p className="px-8 pt-4 text-center font-lexend-exa text-[11px] text-white/60">
        A foto é tirada agora, sem galeria. Só o seu grupo vê.
      </p>

      <div className="mt-auto flex flex-col gap-3 px-5 pb-10">
        {foto ? (
          <>
            <button onClick={() => onFoto(foto)} className="h-[58px] rounded-[20px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] font-lexend-exa text-lg font-bold">Usar esta foto</button>
            <button onClick={() => setFoto(null)} className="h-12 rounded-[18px] border border-white/20 font-lexend-exa text-sm">Tirar outra</button>
          </>
        ) : (
          <>
            {!erro && (
              <button onClick={tirar} aria-label="Tirar foto" className="mx-auto flex size-20 items-center justify-center rounded-full border-4 border-white">
                <span className="size-14 rounded-full bg-white" />
              </button>
            )}
            <button onClick={onSemFoto} className="font-lexend-exa text-xs text-white/60 underline">Fazer check-in sem foto (não conta no ranking do grupo)</button>
          </>
        )}
      </div>
    </div>
  );
}
