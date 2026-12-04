import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Loader2, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useCollection } from '@/hooks/useCollection'
import type { Database, TableName } from '@/lib/types'
import { cn } from '@/lib/utils'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Modal } from '@/components/ui/Modal'
import { ImageUploader } from '@/components/ui/ImageUploader'
import { useToast } from '@/components/ui/Toast'

/* ------------------------------- field schema ------------------------------ */

export type FieldType =
  | 'text'
  | 'textarea'
  | 'longtext'
  | 'number'
  | 'date'
  | 'select'
  | 'tags'
  | 'image'
  | 'file'
  | 'boolean'
  | 'url'
  | 'email'

export interface FieldDef<T> {
  name: keyof T & string
  label: string
  type: FieldType
  placeholder?: string
  help?: string
  required?: boolean
  options?: { label: string; value: string }[]
  folder?: string
  /** Accept list for 'file' fields, e.g. "video/*,audio/*". */
  accept?: string
  fullWidth?: boolean
  /** Hide this field from the table columns list (form only). */
  hideInTable?: boolean
}

export interface ColumnDef<T> {
  key: keyof T & string
  label: string
  render?: (row: T) => ReactNode
  className?: string
}

interface CrudManagerProps<T extends TableName> {
  table: T
  title: string
  description?: string
  fields: FieldDef<Database[T]>[]
  columns: ColumnDef<Database[T]>[]
  defaultValues: Partial<Database[T]>
  orderBy?: string
  searchKeys?: (keyof Database[T] & string)[]
  emptyTitle?: string
  emptyDescription?: string
  intro?: ReactNode
  entityLabel?: string
}

/* --------------------------------- helpers -------------------------------- */

function toFormState<T>(fields: FieldDef<T>[], row: Partial<T>): Record<string, any> {
  const state: Record<string, any> = {}
  for (const field of fields) {
    const value = (row as any)[field.name]
    if (field.type === 'tags') {
      state[field.name] = Array.isArray(value) ? value.join(', ') : ''
    } else if (field.type === 'boolean') {
      state[field.name] = Boolean(value)
    } else {
      state[field.name] = value ?? ''
    }
  }
  return state
}

function fromFormState<T>(fields: FieldDef<T>[], state: Record<string, any>): Record<string, any> {
  const payload: Record<string, any> = {}
  for (const field of fields) {
    const raw = state[field.name]
    if (field.type === 'tags') {
      payload[field.name] = String(raw ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    } else if (field.type === 'number') {
      payload[field.name] = raw === '' || raw == null ? 0 : Number(raw)
    } else if (field.type === 'boolean') {
      payload[field.name] = Boolean(raw)
    } else {
      // Empty text fields must become '' — never null. Columns are declared
      // `not null default ''`, and an explicit null would violate that
      // constraint (the default only applies when the column is omitted).
      payload[field.name] = raw == null || raw === '' ? '' : raw
    }
  }
  return payload
}

/* -------------------------------- component ------------------------------- */

export function CrudManager<T extends TableName>({
  table,
  title,
  description,
  fields,
  columns,
  defaultValues,
  orderBy,
  searchKeys = [],
  emptyTitle = 'Nothing here yet',
  emptyDescription = 'Create your first item to get started.',
  intro,
  entityLabel = 'item',
}: CrudManagerProps<T>) {
  const { items, loading, error, create, update, remove } = useCollection(table, { orderBy })
  const { success, error: toastError } = useToast()

  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Database[T] | null>(null)
  const [form, setForm] = useState<Record<string, any>>({})
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState<Database[T] | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    if (!search.trim() || searchKeys.length === 0) return items
    const needle = search.toLowerCase()
    return items.filter((row) =>
      searchKeys.some((key) => String((row as any)[key] ?? '').toLowerCase().includes(needle)),
    )
  }, [items, search, searchKeys])

  const openCreate = () => {
    setEditing(null)
    setForm(toFormState(fields, defaultValues as any))
    setModalOpen(true)
  }

  const openEdit = (row: Database[T]) => {
    setEditing(row)
    setForm(toFormState(fields, row as any))
    setModalOpen(true)
  }

  const handleSave = async () => {
    const missing = fields.filter((field) => field.required && !String(form[field.name] ?? '').trim())
    if (missing.length > 0) {
      toastError(`Please fill in: ${missing.map((field) => field.label).join(', ')}.`)
      return
    }
    setSaving(true)
    try {
      const payload = fromFormState(fields, form)
      if (editing) {
        await update((editing as any).id, payload as any)
        success(`${entityLabel} updated.`)
      } else {
        await create(payload as any)
        success(`${entityLabel} created.`)
      }
      setModalOpen(false)
    } catch (err) {
      toastError(err instanceof Error ? err.message : 'Could not save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!toDelete) return
    setDeleting(true)
    try {
      await remove((toDelete as any).id)
      success(`${entityLabel} deleted.`)
      setToDelete(null)
    } catch (err) {
      toastError(err instanceof Error ? err.message : 'Could not delete.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="heading-lg">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>}
        </div>
        <button type="button" className="btn-gold shrink-0" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add {entityLabel}
        </button>
      </div>

      {intro}

      {searchKeys.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            className="field pl-10"
            placeholder="Search…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      )}

      {loading ? (
        <Spinner label="Loading…" />
      ) : error ? (
        <EmptyState title="Could not load data" description={error} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={
            <button type="button" className="btn-gold mt-2" onClick={openCreate}>
              <Plus className="h-4 w-4" /> Add {entityLabel}
            </button>
          }
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-white/10 lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/50">
                <tr>
                  {columns.map((column) => (
                    <th key={column.key} className={cn('px-4 py-3 font-semibold', column.className)}>
                      {column.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filtered.map((row) => (
                  <tr key={(row as any).id} className="transition hover:bg-white/[0.03]">
                    {columns.map((column) => (
                      <td key={column.key} className={cn('px-4 py-3 align-top text-white/80', column.className)}>
                        {column.render ? column.render(row) : String((row as any)[column.key] ?? '—')}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(row)}
                          className="rounded-lg border border-white/10 p-2 text-white/70 transition hover:border-gold/50 hover:text-gold-light"
                          aria-label="Edit"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setToDelete(row)}
                          className="rounded-lg border border-white/10 p-2 text-red-300/80 transition hover:border-red-400/50 hover:text-red-200"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="grid gap-4 lg:hidden">
            {filtered.map((row) => (
              <div key={(row as any).id} className="card p-4">
                <dl className="space-y-2">
                  {columns.slice(0, 4).map((column) => (
                    <div key={column.key} className="flex gap-3 text-sm">
                      <dt className="w-24 shrink-0 text-xs uppercase tracking-wider text-white/40">
                        {column.label}
                      </dt>
                      <dd className="flex-1 text-white/80">
                        {column.render ? column.render(row) : String((row as any)[column.key] ?? '—')}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex gap-2">
                  <button type="button" className="btn-ghost flex-1 px-3 py-2 text-xs" onClick={() => openEdit(row)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    className="btn-danger flex-1 px-3 py-2 text-xs"
                    onClick={() => setToDelete(row)}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${entityLabel}` : `New ${entityLabel}`}
        size="lg"
        footer={
          <>
            <button type="button" className="btn-ghost" onClick={() => setModalOpen(false)} disabled={saving}>
              Cancel
            </button>
            <button type="button" className="btn-gold" onClick={handleSave} disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Save changes' : `Create ${entityLabel}`}
            </button>
          </>
        }
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className={cn(field.fullWidth && 'sm:col-span-2')}>
              <FieldInput
                field={field}
                value={form[field.name]}
                onChange={(value) => setForm((prev) => ({ ...prev, [field.name]: value }))}
              />
            </div>
          ))}
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title={`Delete ${entityLabel}?`}
        description="This action cannot be undone."
        busy={deleting}
        onConfirm={handleDelete}
        onClose={() => setToDelete(null)}
      />
    </div>
  )
}

/* ------------------------------ field renderer ---------------------------- */

function FieldInput<T>({
  field,
  value,
  onChange,
}: {
  field: FieldDef<T>
  value: any
  onChange: (value: any) => void
}) {
  if (field.type === 'image' || field.type === 'file') {
    return (
      <ImageUploader
        value={value || null}
        onChange={onChange}
        folder={field.folder ?? 'general'}
        label={field.label}
        accept={field.type === 'file' ? (field.accept ?? 'image/*,video/*') : 'image/*'}
      />
    )
  }

  return (
    <div>
      <label className="label">
        {field.label}
        {field.required && <span className="ml-1 text-gold">*</span>}
      </label>

      {field.type === 'textarea' && (
        <textarea
          className="field min-h-[96px] resize-y"
          rows={3}
          placeholder={field.placeholder}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {field.type === 'longtext' && (
        <textarea
          className="field min-h-[200px] resize-y leading-relaxed"
          rows={8}
          placeholder={field.placeholder}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {field.type === 'select' && (
        <select
          className="field"
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">Select…</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value} className="bg-charcoal">
              {option.label}
            </option>
          ))}
        </select>
      )}

      {field.type === 'boolean' && (
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={cn(
            'flex h-11 w-full items-center gap-3 rounded-xl border px-4 text-sm transition',
            value
              ? 'border-gold/50 bg-gold/10 text-gold-light'
              : 'border-white/10 bg-white/[0.04] text-white/60',
          )}
        >
          <span
            className={cn(
              'flex h-5 w-9 items-center rounded-full p-0.5 transition',
              value ? 'bg-gold/70' : 'bg-white/20',
            )}
          >
            <span
              className={cn(
                'h-4 w-4 rounded-full bg-white transition',
                value ? 'translate-x-4' : 'translate-x-0',
              )}
            />
          </span>
          {value ? 'Yes' : 'No'}
        </button>
      )}

      {['text', 'number', 'date', 'tags', 'url', 'email'].includes(field.type) && (
        <input
          className="field"
          type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
          placeholder={field.placeholder}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {field.help && <p className="mt-1.5 text-xs text-white/40">{field.help}</p>}
    </div>
  )
}
