import { useCallback, useEffect, useState } from 'react'
import { deleteRow, insertRow, listRows, updateRow, type ListOptions } from '@/lib/db'
import type { Database, TableName } from '@/lib/types'

/**
 * Small reactive hook around the data layer: loads a collection and exposes
 * create / update / remove helpers that keep local state in sync.
 */
export function useCollection<T extends TableName>(table: T, options: ListOptions = {}) {
  const [items, setItems] = useState<Database[T][]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Leave undefined when the caller does not specify one — the data layer picks
  // a sensible column per table (and skips ordering for tables that have none).
  const orderBy = options.orderBy
  const ascending = options.ascending ?? true
  const filterKey = options.eq ? JSON.stringify(options.eq) : ''

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const rows = await listRows(table, { orderBy, ascending, eq: options.eq })
      setItems(rows)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data.')
    } finally {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, orderBy, ascending, filterKey])

  useEffect(() => {
    void load()
  }, [load])

  const create = useCallback(
    async (payload: Partial<Database[T]>) => {
      const row = await insertRow(table, payload)
      setItems((prev) => [...prev, row])
      return row
    },
    [table],
  )

  const update = useCallback(
    async (id: string, patch: Partial<Database[T]>) => {
      const row = await updateRow(table, id, patch)
      setItems((prev) => prev.map((item) => ((item as any).id === id ? row : item)))
      return row
    },
    [table],
  )

  const remove = useCallback(
    async (id: string) => {
      await deleteRow(table, id)
      setItems((prev) => prev.filter((item) => (item as any).id !== id))
    },
    [table],
  )

  return { items, loading, error, reload: load, create, update, remove, setItems }
}
