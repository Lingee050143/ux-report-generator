export function PrimaryPersonaCard({ persona }) {
  if (!persona) return null;
  return (
    <div className="card p-10 bg-white border border-[#E5E7EB] mt-8">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-1/3 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-primary-100 flex items-center justify-center text-4xl">👤</div>
            <div>
              <span className="inline-block px-3 py-1 bg-primary-500 text-white text-[10px] font-bold rounded-full mb-2 uppercase tracking-widest">Primary Persona</span>
              <h1 className="text-3xl m-0 p-0 leading-tight">{persona.name}</h1>
              <p className="text-primary-600 font-medium uppercase tracking-wider text-xs p-0">{persona.occupation} • {persona.age}</p>
            </div>
          </div>
          <div className="bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB]">
            <h5 className="text-xs font-bold text-[#7A7A7A] uppercase tracking-widest mb-3 p-0">Bio</h5>
            <p className="text-[#1C1C1C] text-sm leading-relaxed italic p-0">"{persona.bio}"</p>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold text-primary-600 uppercase tracking-widest mb-4 m-0 p-0">
              <span>🎯</span> Goals
            </h4>
            <ul className="space-y-2">
              {persona.goals?.map((goal, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#1C1C1C] leading-relaxed p-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0"></span>
                  {goal}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold text-amber-600 uppercase tracking-widest mb-4 m-0 p-0">
              <span>⚠️</span> Frustrations
            </h4>
            <ul className="space-y-2">
              {persona.frustrations?.map((frust, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#1C1C1C] leading-relaxed p-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                  {frust}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SecondaryPersonaCard({ persona }) {
  if (!persona) return null;
  return (
    <div className="card p-8 bg-white border border-[#E5E7EB] hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">👤</div>
        <div>
          <h3 className="text-xl font-bold m-0 p-0">{persona.name}</h3>
          <p className="text-[#7A7A7A] text-xs font-medium uppercase tracking-wider p-0">{persona.occupation} • {persona.age}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h5 className="text-[10px] font-bold text-primary-600 uppercase tracking-widest mb-2 p-0">Goals</h5>
          <ul className="space-y-1.5">
            {persona.goals?.slice(0, 3).map((g, i) => (
              <li key={i} className="text-xs text-[#1C1C1C] leading-tight flex items-start gap-2 p-0">
                <span className="text-primary-400 mt-0.5">•</span>
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2 p-0">Frustrations</h5>
          <ul className="space-y-1.5">
            {persona.frustrations?.slice(0, 3).map((f, i) => (
              <li key={i} className="text-xs text-[#1C1C1C] leading-tight flex items-start gap-2 p-0">
                <span className="text-amber-400 mt-0.5">•</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
