import { Check } from 'lucide-react'
import { PROCESSING_STEPS } from '../data/states'
import type { StepIndex } from '../types/order'

export function ProcessStepper({ current }: { current: StepIndex }) {
  return (
    <ol className="grid md:grid-cols-5">
      {PROCESSING_STEPS.map((name, i) => {
        const kind = i < current ? 'done' : i === current ? 'now' : 'next'
        return (
          <li key={name} aria-current={kind === 'now' ? 'step' : undefined} className="relative flex gap-3 pb-5 last:pb-0 md:flex-col md:gap-2 md:pb-0 md:pr-5">
            {i < PROCESSING_STEPS.length - 1 && (
              <span aria-hidden className={`absolute left-3.5 top-8 h-[calc(100%-1.5rem)] w-0.5 md:left-9 md:top-3.5 md:h-0.5 md:w-[calc(100%-2.5rem)] ${i < current ? 'bg-brand' : 'bg-line'}`} />
            )}
            <span className={`relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold ${
              kind === 'done' ? 'border-brand bg-brand text-white' : kind === 'now' ? 'border-brand bg-white text-brand ring-4 ring-brand-soft' : 'border-line bg-white text-muted'}`}>
              {kind === 'done' ? <Check size={15} aria-hidden /> : i + 1}
            </span>
            <span>
              <span className={`block text-[15px] leading-snug ${kind === 'next' ? 'text-muted' : 'font-semibold'}`}>{name}</span>
              <span className="text-sm text-muted">{kind === 'done' ? 'Пройдено' : kind === 'now' ? 'Сейчас' : 'Дальше'}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
