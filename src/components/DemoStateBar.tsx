import { STATES } from '../data/states'

interface Props { activeId: number; onSelect: (id: number) => void }

export function DemoStateBar({ activeId, onSelect }: Props) {
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <span className="text-sm text-white/70">Демо: состояние заявки</span>
        <div role="group" aria-label="Состояние заявки для демонстрации" className="flex flex-wrap gap-1">
          {STATES.map(s => (
            <button key={s.id} type="button" onClick={() => onSelect(s.id)} aria-pressed={s.id === activeId}
              className={`rounded px-2.5 py-1 text-sm ${s.id === activeId ? 'bg-white font-semibold text-ink' : 'text-white/80 hover:bg-white/15'}`}>
              {s.id}. {s.tabLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
