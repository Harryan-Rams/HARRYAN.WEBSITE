import { Lock } from 'lucide-react'
import { CrudManager } from '@/components/admin/CrudManager'
import { useCollection } from '@/hooks/useCollection'
import { usePageMeta } from '@/hooks/usePageMeta'

/**
 * Manages the private love-story area: the three personal profiles, plus the
 * timeline events and memories attached to each one. Everything here is kept
 * private and never shown on public pages.
 */
export function LoveStoriesAdmin() {
  usePageMeta('Love Stories', 'Manage your private love-story profiles, events and memories.')
  const { items: stories } = useCollection('love_stories')

  const storyOptions = stories.map((story) => ({ label: story.name, value: story.id }))

  return (
    <div className="space-y-12">
      <div className="flex items-start gap-3 rounded-xl border border-wine/40 bg-wine/[0.12] p-4 text-sm">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
        <div className="text-white/75">
          <p className="font-semibold text-blush">Private by default</p>
          <p className="mt-1">
            Every story here is private. To share one on your public &ldquo;Our Story&rdquo; page,
            switch <span className="font-semibold text-blush">Show on public site</span> to Yes.
            Everything else — including the notes and memories — stays visible only to you.
          </p>
        </div>
      </div>

      <CrudManager
        table="love_stories"
        title="Love Story Profiles"
        description="Your personal story profiles: names, dates, where you met and the story that belongs to each."
        entityLabel="profile"
        orderBy="order_index"
        searchKeys={['name', 'nickname']}
        fields={[
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'nickname', label: 'Nickname', type: 'text' },
          { name: 'relationship_label', label: 'Relationship label', type: 'text' },
          {
            name: 'accent',
            label: 'Accent colour',
            type: 'select',
            options: [
              { label: 'Wine', value: 'wine' },
              { label: 'Gold', value: 'gold' },
              { label: 'Blush', value: 'blush' },
            ],
          },
          { name: 'first_met', label: 'First met', type: 'date' },
          { name: 'official_date', label: 'Official date', type: 'date' },
          { name: 'order_index', label: 'Order', type: 'number' },
          { name: 'met_where', label: 'Met where', type: 'text', fullWidth: true },
          { name: 'story', label: 'Story', type: 'longtext', fullWidth: true },
          { name: 'portrait_url', label: 'Portrait', type: 'image', folder: 'love-stories', fullWidth: true },
          {
            name: 'is_public',
            label: 'Show on public site',
            type: 'boolean',
            help: 'Yes shows this story on the public "Our Story" page. Notes stay private.',
          },
        ]}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'nickname', label: 'Nickname' },
          { key: 'relationship_label', label: 'Label' },
          { key: 'is_public', label: 'Public' },
        ]}
        defaultValues={{
          name: '',
          nickname: '',
          relationship_label: '',
          first_met: '',
          official_date: null,
          met_where: '',
          story: '',
          portrait_url: null,
          accent: 'wine',
          order_index: 10,
          is_public: false,
        }}
      />

      <CrudManager
        table="love_story_events"
        title="Timeline Events"
        description="Special dates and moments for each story. Choose which profile each event belongs to."
        entityLabel="event"
        orderBy="order_index"
        searchKeys={['title']}
        fields={[
          {
            name: 'story_id',
            label: 'Story profile',
            type: 'select',
            required: true,
            options: storyOptions,
          },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'date', label: 'Date', type: 'date' },
          { name: 'order_index', label: 'Order', type: 'number' },
          { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
          { name: 'image_url', label: 'Photo', type: 'image', folder: 'love-stories', fullWidth: true },
        ]}
        columns={[
          { key: 'title', label: 'Title' },
          { key: 'date', label: 'Date' },
        ]}
        defaultValues={{
          story_id: '',
          title: '',
          description: '',
          date: '',
          image_url: null,
          order_index: 10,
        }}
      />

      <CrudManager
        table="love_story_memories"
        title="Memories & Notes"
        description="Private notes and photographs attached to each story profile."
        entityLabel="memory"
        orderBy="created_at"
        searchKeys={['title']}
        fields={[
          {
            name: 'story_id',
            label: 'Story profile',
            type: 'select',
            required: true,
            options: storyOptions,
          },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'content', label: 'Memory', type: 'longtext', fullWidth: true },
          { name: 'image_url', label: 'Photo', type: 'image', folder: 'love-stories', fullWidth: true },
        ]}
        columns={[
          { key: 'title', label: 'Title' },
        ]}
        defaultValues={{
          story_id: '',
          title: '',
          content: '',
          image_url: null,
        }}
      />
    </div>
  )
}
