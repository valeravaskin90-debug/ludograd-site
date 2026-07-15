const achievements = [
  {
    tournament: "Kiberzonecup2",
    place: "2 место",
    result: "Silver Run",
    description: "Призовое место команды Ludogard × MIK в турнире.",
  },
  {
    tournament: "SecondChance2026",
    place: "1 место",
    result: "Champion",
    description: "1 место по Мурманской области среди учебных заведений.",
  },
  {
    tournament: "MajorEvent2026",
    place: "2 место",
    result: "Finalist",
    description: "Призовое место команды Ludogard × MIK в турнире.",
  },
];

const posts = [
  {
    type: "Турнир",
    title: "Kiberzonecup2 / SecondChance2026 / MajorEvent2026",
    place: "Турнирный путь команды Ludogard × MIK",
    description:
      "Публикация о турнирном пути команды, призовых местах и участии состава в киберспортивных событиях.",
    href: "https://vk.com/wall-229426243_60",
  },
  {
    type: "Пост о команде",
    title: "Ludogard × MIK",
    place: "Команда Мурманского индустриального колледжа",
    description:
      "Пост о нашей команде, составе, игроках и развитии киберспортивного направления.",
    href: "https://vk.com/wall-229426243_45",
  },
];

export default function TeamInfo() {
  return (
    <section
      id="team-info"
      className="relative bg-transparent px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
            About Us
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-widest text-red-600 sm:text-5xl">
            О НАС
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-300">
            <span className="font-bold text-red-500">Ludogard × MIK</span> — это
            киберспортивная команда учащихся Мурманского индустриального
            колледжа, собранная вокруг Dota 2, командной игры и желания
            развиваться в соревновательном направлении.
          </p>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Мы объединили игроков с разными ролями, стилями и сигнатурными
            героями в один состав. У каждого участника есть своя позиция, свой
            характер и свой вклад в игру: кто-то создаёт темп, кто-то берёт
            ответственность в драках, кто-то контролирует карту, а кто-то держит
            команду в сложных моментах.
          </p>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Визуальная идея сайта построена на образе игровой колоды: каждый
            игрок — отдельная карта, отдельная роль и отдельный герой. Вместе
            эти карты собираются в единую колоду Ludogard × MIK, где капитан
            ведёт состав вперёд, а команда играет как одно целое.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-red-600/30 bg-zinc-950/80 p-6 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                Team
              </p>

              <h3 className="mt-3 text-xl font-black text-white">
                Команда МИК
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Состав учащихся Мурманского индустриального колледжа,
                выступающий в киберспортивных турнирах.
              </p>
            </div>

            <div className="rounded-3xl border border-red-600/30 bg-zinc-950/80 p-6 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                Game
              </p>

              <h3 className="mt-3 text-xl font-black text-white">Dota 2</h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Основная дисциплина команды, где важны стратегия, коммуникация,
                макроигра и доверие между игроками.
              </p>
            </div>

            <div className="rounded-3xl border border-red-600/30 bg-zinc-950/80 p-6 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                Style
              </p>

              <h3 className="mt-3 text-xl font-black text-white">
                Колода карт
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Каждый игрок представлен как карта: со своей ролью, героем,
                номером и местом в составе.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
            Achievements
          </p>

          <h3 className="mt-4 text-3xl font-black tracking-widest text-white">
            ТУРНИРНЫЙ ПУТЬ
          </h3>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {achievements.map((item) => (
            <div
              key={item.tournament}
              className="group relative overflow-hidden rounded-3xl border border-red-600/30 bg-zinc-950/80 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-red-500 hover:shadow-2xl hover:shadow-red-600/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-black opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-400">
                  {item.result}
                </p>

                <h4 className="mt-5 text-2xl font-black uppercase tracking-wider text-white">
                  {item.tournament}
                </h4>

                <p className="mt-5 text-5xl font-black text-red-600">
                  {item.place}
                </p>

                <p className="mt-5 text-sm leading-6 text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
            Team Posts
          </p>

          <h3 className="mt-4 text-3xl font-black tracking-widest text-white">
            ПУБЛИКАЦИИ О НАС
          </h3>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-3xl border border-red-600/30 bg-zinc-950/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-red-500 hover:shadow-2xl hover:shadow-red-600/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-black opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="relative z-10">
                <span className="inline-flex rounded-full border border-red-600/40 bg-red-600/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-red-300">
                  {post.type}
                </span>

                <h3 className="mt-6 text-2xl font-black uppercase tracking-wider text-white transition group-hover:text-red-500">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm font-semibold text-gray-300">
                  {post.place}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {post.description}
                </p>

                <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                  Открыть пост →
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}