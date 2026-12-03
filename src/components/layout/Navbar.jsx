import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <header className="flex items-center justify-between border-b border-slate-200/80 py-5 dark:border-white/[0.07]">
      <a href="/" className="group flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-500/10 text-xl ring-1 ring-sky-500/15">
          🌤️
        </span>

        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          atmos<span className="text-sky-500">.</span>
        </span>
      </a>

      <div className="flex items-center gap-3">
        <span className="hidden text-xs font-medium tracking-wide text-slate-400 sm:block">
          WEATHER, MADE CLEAR
        </span>

        <ThemeToggle />
      </div>
    </header>
  );
};

export default Navbar;
