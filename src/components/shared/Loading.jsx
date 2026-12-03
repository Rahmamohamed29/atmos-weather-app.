const Loading = () => {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/5">
      <div className="h-11 w-11 animate-spin rounded-full border-[3px] border-sky-500/20 border-t-sky-400" />

      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        Getting the latest weather...
      </p>
    </div>
  );
};

export default Loading;
