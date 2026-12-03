const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="rounded-3xl border border-rose-200 bg-rose-50 p-7 text-center dark:border-rose-400/20 dark:bg-rose-400/10"
    >
      <span className="mb-3 block text-3xl">⚠️</span>

      <h2 className="font-semibold text-rose-700 dark:text-rose-300">
        We couldn't find that weather
      </h2>

      <p className="mt-2 text-sm text-rose-600 dark:text-rose-200/75">
        {message}
      </p>
    </div>
  );
};

export default ErrorMessage;
