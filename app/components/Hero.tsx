import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-6 text-white"
    >
      <div className="absolute h-[600px] w-[600px] rounded-full bg-red-600/20 blur-3xl" />
      <div className="absolute bottom-20 right-20 h-[300px] w-[300px] rounded-full bg-red-900/20 blur-3xl" />

      <div className="relative z-10 max-w-4xl text-center">
        <div className="mx-auto mb-8 flex justify-center">
          <Image
            src="/ludograd-logo.jpg"
            alt="Ludograd logo"
            width={180}
            height={180}
            className="rounded-2xl border border-red-600/30 shadow-2xl shadow-red-600/30"
            priority
          />
        </div>

        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-gray-500">
          Murmansk Industrial College
        </p>

        <h1 className="text-5xl font-black tracking-widest text-red-600 sm:text-7xl md:text-8xl">
          LUDOGARD
        </h1>

        <h2 className="mt-3 text-2xl font-bold tracking-[0.3em] text-white sm:text-4xl">
          × MIK
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
          Проект команды Ludogard × MIK — это сайт киберспортивного состава
          учащихся Мурманского индустриального колледжа, созданный для
          представления игроков, их ролей, героев и достижений.
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
          Каждый участник команды оформлен как отдельная карта колоды: со своим
          номером, позицией, стилем игры и сигнатурными героями.
        </p>

        <a
          href="#team-info"
          className="mt-10 inline-block rounded-xl bg-red-600 px-8 py-4 text-lg font-bold transition-all duration-300 hover:scale-105 hover:bg-red-700"
        >
          О ПРОЕКТЕ
        </a>
      </div>
    </section>
  );
}