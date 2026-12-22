import * as library from '@qnx/vuetify'
import * as integrations from '@qnx/vuetify/integrations'
import type { PlaygroundEntry } from '../types'
import { dataEntries } from './data'
import { feedbackEntries } from './feedback'
import { fieldEntries } from './fields'
import { formEntries } from './forms'
import { utilityEntries } from './utilities'
import { QNX, QNX_INTEGRATIONS } from './shared'

export const catalog: PlaygroundEntry[] = [
    ...fieldEntries.filter((entry) => entry.category !== 'Integrations'),
    ...formEntries,
    ...dataEntries,
    ...feedbackEntries,
    ...fieldEntries.filter((entry) => entry.category === 'Integrations'),
    ...utilityEntries
]

export const categoryOrder = [
    'Form fields',
    'Forms',
    'Data tables',
    'Lists & filters',
    'Feedback',
    'Integrations',
    'Setup & localization'
]

// 1.0.0-beta.1 still exports these; 1.0.0-beta.2 doesn't. Remove this with that update.
const removedNext = [
    'VqDatatableItemAction',
    'deleteItemValue',
    'updateItemKeyValue',
    'updateItemValue',
    'useFormFilterRepository'
]

const publicExports = [
    ...Object.keys(library)
        .filter((name) => !removedNext.includes(name))
        .map((name) => `${QNX}:${name}`),
    ...Object.keys(integrations).map((name) => `${QNX_INTEGRATIONS}:${name}`)
]

// Read from the module itself, so a library upgrade that adds an export shows up
// on the page, and fails the unit test, until it has an entry.
export const coverage = () => {
    const covered = new Set(
        catalog.map((entry) => `${entry.importPath}:${entry.exportName}`)
    )
    return {
        total: publicExports.length,
        missing: publicExports.filter((key) => !covered.has(key)),
        stale: [...covered].filter((key) => !publicExports.includes(key))
    }
}
