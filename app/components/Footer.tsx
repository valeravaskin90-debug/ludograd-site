const links = [
  {
    title: "Официальный сайт МИК",
    description: "Сайт Мурманского индустриального колледжа",
    href: "https://murindkol.ru",
  },
  {
    title: "VK МИК",
    description: "Официальная группа Мурманского индустриального колледжа",
    href: "https://vk.com/mik_murmansk",
  },
  {
    title: "VK Ludogard",
    description: "Группа или страница команды Ludogard",
    href: "https://vk.com/",
  },
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="relative border-t border-white/10 bg-black/40 px-6 py-16 text-gray-400 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
            Official Links
          </p>

          <h3 className="mt-4 text-3xl font-black tracking-widest text-red-600">
            LUDOGARD × MIK
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            Коллаб команды Ludogard и Мурманского индустриального колледжа.
            Здесь собраны ссылки на официальные ресурсы проекта.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-3xl border border-red-600/30 bg-zinc-950/80 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-red-500 hover:shadow-2xl hover:shadow-red-600/20"
            >
              <p className="text-xl font-black text-white transition group-hover:text-red-500">
                {link.title}
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {link.description}
              </p>

              <p className="mt-5 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                Перейти →
              </p>
            </a>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-600">
            © 2026 Ludogard × MIK
          </p>
        </div>
      </div>
    </footer>
  );
}