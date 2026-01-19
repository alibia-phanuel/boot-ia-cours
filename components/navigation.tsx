export const Navigation = () => {
  return (
    <nav className="border-b border-[var(--foreground)]/10">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <div className="flex container h-16 items-center justify-between px-4  mx-auto">
          <div className="max-w-5xl  px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  RAG Assistant
                </h1>
                <p className="text-xs text-slate-500">
                  Posez vos questions intelligemment
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">App</div>
        </div>
      </div>
    </nav>
  );
};
