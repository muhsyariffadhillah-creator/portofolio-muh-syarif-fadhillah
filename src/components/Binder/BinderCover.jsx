export default function BinderCover({onOpen}) {
  return (
    <div
      className="
        mt-12
        w-[320px]
        h-[450px]
        rounded-lg
        border-2
        border-slate-300
        bg-white
        shadow-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
        cursor-pointer
        p-8
      "
    >
      <p className="text-sm tracking-[0.3em] text-slate-500 uppercase">
        Professional Portfolio
      </p>

      <div className="mt-8 border-t border-slate-300 pt-6 space-y-5">

        <div>
          <p className="text-xs text-slate-500 uppercase">
            Owner
          </p>

          <h2 className="font-semibold text-slate-800">
            Muh. Syarif Fadhillah
          </h2>
        </div>

        <div>
          <p className="text-xs text-slate-500 uppercase">
            Discipline
          </p>

          <h2 className="font-semibold text-slate-800">
            Civil Engineering
          </h2>
        </div>

        <div>
          <p className="text-xs text-slate-500 uppercase">
            Document No.
          </p>

          <h2 className="font-semibold text-slate-800">
            MSF-2026-001
          </h2>
        </div>

        <div>
          <p className="text-xs text-slate-500 uppercase">
            Status
          </p>

          <h2 className="font-semibold text-green-600">
            Final
          </h2>
        </div>

      </div>

      <div className="mt-10 text-center">

        <button onClick={onOpen}
          className="
            rounded-lg
            bg-blue-600
            px-6
            py-3
            font-semibold
            text-white
            hover:bg-blue-700
            transition
          "
        >
          OPEN BINDER
        </button>

      </div>

    </div>
  );
}