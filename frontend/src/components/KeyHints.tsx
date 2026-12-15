interface KeyHintsProps {
  /** Card offers 1/2/3 shortcuts for its top choices. */
  hasChoices: boolean
  onPicker: () => void
}

const kbd = 'rounded border border-stone-300 bg-stone-100 px-1.5 py-0.5 font-mono text-[11px] text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'

function Hint({ keys, label }: { keys: string[]; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap">
      {keys.map((k) => (
        <kbd key={k} className={kbd}>
          {k}
        </kbd>
      ))}
      <span>{label}</span>
    </span>
  )
}

/** Desktop-only strip of keyboard shortcuts. "N" is also a button: it is the way to send a file to any folder. */
export function KeyHints({ hasChoices, onPicker }: KeyHintsProps) {
  return (
    <footer
      data-testid="key-hints"
      aria-label="Keyboard shortcuts"
      className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-stone-200 px-3 py-2 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400"
    >
      <Hint keys={['←', '↑', '→', '↓']} label="Fling" />
      {hasChoices && <Hint keys={['1', '2', '3']} label="Pick a choice" />}
      <button
        type="button"
        onClick={onPicker}
        title="Send this file to any folder, or create one"
        className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950"
      >
        <kbd className={kbd}>N</kbd>
        <span>Choose any folder</span>
      </button>
      <Hint keys={['Space']} label="Preview" />
      <Hint keys={['Tab']} label="Later" />
      <Hint keys={['Z']} label="Undo" />
    </footer>
  )
}
