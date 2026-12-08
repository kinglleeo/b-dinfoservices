export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-100 py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs font-medium text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} BeD Info Services. Todos os direitos reservados.</p>
        <p className="font-semibold uppercase tracking-wider text-zinc-400"></p>
      </div>
    </footer>
  );
}
