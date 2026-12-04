import { useState } from 'react'
import { Loader2, Mail, MailOpen, MessageSquare, Trash2 } from 'lucide-react'
import { useCollection } from '@/hooks/useCollection'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useToast } from '@/components/ui/Toast'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { cn, formatDate } from '@/lib/utils'
import type { ContactMessage } from '@/lib/types'

/**
 * Inbox for messages submitted through the public contact form.
 * Supports marking as read/unread and deleting.
 */
export function MessagesAdmin() {
  usePageMeta('Messages', 'Messages received through the contact form.')
  const { items, loading, error, update, remove } = useCollection('contact_messages', {
    orderBy: 'created_at',
    ascending: false,
  })
  const { success, error: toastError } = useToast()

  const [toDelete, setToDelete] = useState<ContactMessage | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const unreadCount = items.filter((message) => !message.read).length

  const toggleRead = async (message: ContactMessage) => {
    setBusyId(message.id)
    try {
      await update(message.id, { read: !message.read })
    } catch (err) {
      toastError(err instanceof Error ? err.message : 'Could not update the message.')
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async () => {
    if (!toDelete) return
    setDeleting(true)
    try {
      await remove(toDelete.id)
      success('Message deleted.')
      setToDelete(null)
    } catch (err) {
      toastError(err instanceof Error ? err.message : 'Could not delete the message.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-lg">Messages</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          {items.length === 0
            ? 'Messages sent through your contact form will appear here.'
            : `${items.length} total · ${unreadCount} unread`}
        </p>
      </div>

      {loading ? (
        <Spinner label="Loading messages…" />
      ) : error ? (
        <EmptyState title="Could not load messages" description={error} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<MessageSquare className="h-7 w-7" />}
          title="No messages yet"
          description="When someone uses your contact form, their message will show up here."
        />
      ) : (
        <div className="grid gap-4">
          {items.map((message) => (
            <article
              key={message.id}
              className={cn(
                'card p-5 transition',
                message.read ? 'opacity-75' : 'border-gold/25',
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-semibold text-white">{message.name}</h2>
                    {!message.read && <span className="chip-gold">New</span>}
                  </div>
                  <p className="mt-1 text-sm text-gold/80">{message.email}</p>
                  {message.subject && (
                    <p className="mt-1 text-sm font-medium text-white/85">{message.subject}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="btn-ghost px-3 py-2 text-xs"
                    onClick={() => toggleRead(message)}
                    disabled={busyId === message.id}
                  >
                    {busyId === message.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : message.read ? (
                      <Mail className="h-3.5 w-3.5" />
                    ) : (
                      <MailOpen className="h-3.5 w-3.5" />
                    )}
                    {message.read ? 'Mark unread' : 'Mark read'}
                  </button>
                  <button
                    type="button"
                    className="btn-danger px-3 py-2 text-xs"
                    onClick={() => setToDelete(message)}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm text-white/80">{message.message}</p>
              {message.created_at && (
                <p className="mt-4 text-xs uppercase tracking-widest text-white/40">
                  {formatDate(message.created_at)}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete message?"
        description="This action cannot be undone."
        busy={deleting}
        onConfirm={handleDelete}
        onClose={() => setToDelete(null)}
      />
    </div>
  )
}
