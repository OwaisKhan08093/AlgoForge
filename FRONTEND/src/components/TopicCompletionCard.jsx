import { useState } from "react";
import { useProgress } from "../context/ProgressContext";

function TopicCompletionCard({ topic, title }) {
  const { completeTopic, isTopicCompleted } = useProgress();

  const [isCompleting, setIsCompleting] = useState(false);
  const [error, setError] = useState("");

  const completed = isTopicCompleted(topic);

  const handleComplete = async () => {
    try {
      setIsCompleting(true);
      setError("");

      await completeTopic(topic);
    } catch (error) {
      setError(
        error.message ||
          `Unable to mark ${title} as completed`
      );
    } finally {
      setIsCompleting(false);
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl lg:rounded-3xl border p-5 sm:p-7 lg:p-9 mb-4 sm:mb-6 lg:mb-8 ${
        completed
          ? "bg-green-500/10 border-green-500/40"
          : "bg-cyan-500/10 border-cyan-500/40"
      }`}
    >
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <p
            className={`text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-2 ${
              completed
                ? "text-green-400"
                : "text-cyan-400"
            }`}
          >
            Topic Progress
          </p>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">
            {completed
              ? `✓ ${title} Completed`
              : `Ready to finish ${title}?`}
          </h2>

          <p className="text-slate-400 text-xs sm:text-sm lg:text-base leading-5 sm:leading-6 max-w-2xl">
            {completed
              ? "Great work. Your completion status is saved to your account and will remain available when you log in again."
              : "Mark this topic as completed when you have finished the notes, visualizations, algorithms, and quiz."}
          </p>

          {error && (
            <p className="mt-3 text-red-400 text-xs sm:text-sm">
              {error}
            </p>
          )}
        </div>

        {completed ? (
          <div className="shrink-0 inline-flex items-center justify-center gap-2 bg-green-500/15 border border-green-500/40 text-green-300 px-5 py-3 rounded-xl font-bold">
            <span className="text-lg">✓</span>
            Completed
          </div>
        ) : (
          <button
            onClick={handleComplete}
            disabled={isCompleting}
            className="shrink-0 bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-800 disabled:text-slate-400 disabled:cursor-not-allowed active:scale-95 text-black px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold transition-all"
          >
            {isCompleting
              ? "Saving Progress..."
              : `Mark ${title} as Completed`}
          </button>
        )}
      </div>
    </div>
  );
}

export default TopicCompletionCard;