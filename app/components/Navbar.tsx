export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="text-lg font-black tracking-widest text-red-600"
        >
          LUDOGARD × MIK
        </a>

        <nav className="hidden gap-6 text-sm text-gray-300 sm:flex">
          <a href="#hero" className="transition hover:text-red-500">
            Главная
          </a>

          <a href="#roster" className="transition hover:text-red-500">
            Состав
          </a>

          <a href="#team-info" className="transition hover:text-red-500">
            О проекте
          </a>
        </nav>
      </div>
    </header>
  );
}