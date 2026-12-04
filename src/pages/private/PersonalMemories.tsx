import { Heart, Lock } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { formatDate } from '@/lib/utils'

/**
 * Private area: personal memories.
 * Guarded by <ProtectedRoute> in App.tsx, so only the signed-in owner ever
 * reaches this page. Nothing here is rendered anywhere on the public site.
 */
export function PersonalMemories() {
  usePageMeta('Personal Memories', 'A private space for Harryan Rams\u2019 memories.')
  const { items: memories, loading } = useCollection('memories')

  return (
    <>
      <section className="relative grain overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-wine-radial opacity-60" aria-hidden />
        <div className="container-x py-20 text-center sm:py-24">
          <Reveal>
            <span className="eyebrow justify-center">
              <Lock className="h-3.5 w-3.5" /> Private · Owner only
            </span>
            <h1 className="heading-xl mx-auto mt-6 max-w-3xl">
              Personal <span className="text-gradient-gold">Memories</span>
            </h1>
            <div className="gold-rule mx-auto mt-6" />
            <p className="mx-auto mt-6 max-w-2xl text-muted">
              A private space for the memories I keep. Only I can see this page while signed in — it
              is never shown on the public website.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          {loading ? (
            <Spinner label="Loading your memories…" />
          ) : memories.length === 0 ? (
            <EmptyState
              icon={<Heart className="h-7 w-7" />}
              title="No memories yet"
              description="Add memories from the Admin Dashboard and they will appear here."
            />
          ) : (
            <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {memories.map((memory) => (
                <StaggerItem key={memory.id}>
                  <article className="card card-hover flex h-full flex-col overflow-hidden">
                    <Thumb
                      src={memory.image_url}
                      alt={memory.title}
                      className="h-52 rounded-b-none border-0 border-b"
                      icon={<Heart className="h-7 w-7" />}
                    />
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      {memory.category && <span className="chip-gold w-fit">{memory.category}</span>}
                      <h2 className="heading-md text-xl">{memory.title}</h2>
                      <p className="whitespace-pre-line text-sm text-muted">{memory.content}</p>
                      {memory.date && (
                        <span className="mt-auto text-xs uppercase tracking-widest text-gold/70">
                          {formatDate(memory.date)}
                        </span>
                      )}
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>
    </>
  )
}
