import type { PropType } from 'vue'
import type { LogEvent, PlaygroundConfig, PlaygroundEntry, SlotExample } from '../types'

// The props every demo takes.
export const demoProps = {
    entry: { type: Object as PropType<PlaygroundEntry>, required: true },
    config: { type: Object as PropType<PlaygroundConfig>, required: true },
    slotExamples: { type: Array as PropType<SlotExample[]>, required: true },
    fieldError: { type: String, default: undefined },
    compact: { type: Boolean, default: false },
    log: { type: Function as PropType<LogEvent>, required: true }
} as const
