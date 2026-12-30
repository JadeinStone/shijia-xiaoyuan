'use client';

interface MonumentPageProps {
  unlockedEndings: {
    topic: string;
    inscription: string;
    unlocked: boolean;
  }[];
  onBack: () => void;
}

export function MonumentPage({ unlockedEndings, onBack }: MonumentPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <h2 className="text-white text-2xl font-serif text-center mb-2">修行碑</h2>
        <p className="text-white/40 text-sm font-serif text-center mb-8">
          记录你走过的每一条路
        </p>

        <div className="space-y-4">
          {unlockedEndings.map((ending, i) => (
            <div
              key={i}
              className={`
                rounded-lg border p-5 transition-all duration-300
                ${ending.unlocked
                  ? 'bg-black/40 border-white/20'
                  : 'bg-black/20 border-white/5'
                }
              `}
            >
              {ending.unlocked ? (
                <>
                  <div className="text-white/50 text-xs font-serif mb-2">
                    课题：{ending.topic}
                  </div>
                  <div className="text-white/90 text-lg font-serif">
                    {ending.inscription}
                  </div>
                </>
              ) : (
                <div className="text-white/20 text-lg font-serif text-center">
                  ????
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={onBack}
            className="px-6 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white/70 hover:bg-white/15 transition-all duration-200 font-serif text-sm"
          >
            返回
          </button>
        </div>
      </div>
    </div>
  );
}
