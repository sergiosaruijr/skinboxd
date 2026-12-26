import Image from "next/image";
import Link from "next/link";

export default function Entrar() {
  return (
    <main className="relative min-h-[956px] h-dvh overflow-hidden bg-bg">
      <Image src="/figma/login-bg.png" alt="" width={540} height={956} priority className="absolute inset-0 h-full w-full object-cover object-left" />
      <div className="absolute inset-x-0 top-px h-[247px] bg-gradient-to-b from-[#00000066] via-[#1a1a1a33] to-transparent" />
      <h1 className="absolute left-[42px] top-[99px] font-syne text-[40px] font-extrabold text-vermelho [text-shadow:0_4px_4px_#0000004d]">
        SKINBOXD
      </h1>

      {/* Sem back-end ainda: o formulário só leva para o início. O login real entra com o Supabase. */}
      <form action="/" className="absolute left-[27px] top-[476px] h-[431px] w-[385px] rounded-[50px] bg-[#d9d9d933] px-[38px] pt-8 backdrop-blur-sm">
        <h2 className="font-lexend-exa text-[26px] font-bold text-white [text-shadow:0_4px_4px_#00000040]">Acessar sua conta</h2>
        <input type="email" name="email" placeholder="E-mail" className="mt-[26px] h-[46px] w-full rounded-[8px] bg-[#ebebeb33] px-[22px] font-martel text-[16px] font-bold text-white outline-none placeholder:text-[#30303080]" />
        <input type="password" name="senha" placeholder="Senha" className="mt-[28px] h-[47px] w-full rounded-[8px] bg-[#f6f6f633] px-[22px] font-martel text-[16px] font-bold text-white outline-none placeholder:text-[#30303080]" />
        <Link href="#" className="mt-[19px] block font-lexend-exa text-[14px] font-bold text-[#e8e8e8]">Esqueceu a senha?</Link>
        <button className="mx-auto mt-[13px] block h-[57px] w-[263px] rounded-[20px] bg-[#fbfeffcc] font-lexend-giga text-[30px] font-semibold text-[#303030]">
          Entrar
        </button>
        <div className="mx-auto mt-3 flex w-[263px] justify-between">
          <button type="button" aria-label="Entrar com Google" className="flex h-[46px] w-[65px] items-center justify-center rounded-[20px] bg-white/80">
            <Image src="/figma/google.svg" alt="" width={28} height={29} />
          </button>
          <button type="button" aria-label="Entrar com Apple" className="flex h-[46px] w-[65px] items-center justify-center rounded-[20px] bg-white/80">
            <Image src="/figma/apple.svg" alt="" width={24} height={30} />
          </button>
        </div>
        <p className="mt-3 text-center font-lexend-exa text-[14px] font-bold text-white">
          Não tem conta? <Link href="/cadastro" className="text-[#303030]">Cadastre-se</Link>
        </p>
      </form>
    </main>
  );
}
