/* Admin CRUD page for story chapters. */
import { CrudManager } from '@/components/admin/CrudManager'

export function StoryAdmin() {
  return (
    <CrudManager
      table="story_chapters"
      title="Story Chapters"
      entityLabel="chapter"
      description="Manage the twelve chapters of Harryan's story."
      orderBy="order_index"
      searchKeys={['title', 'summary']}
      fields={[
        { name: 'number', label: 'Chapter number', type: 'text', required: true },
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'period', label: 'Period / year', type: 'text' },
        { name: 'order_index', label: 'Order', type: 'number' },
        { name: 'summary', label: 'Summary', type: 'textarea', fullWidth: true },
        { name: 'body', label: 'Full chapter text', type: 'longtext', fullWidth: true },
        { name: 'image_url', label: 'Chapter image', type: 'image', folder: 'story', fullWidth: true },
      ]}
      columns={[
        { key: 'number', label: 'No.' },
        { key: 'title', label: 'Title' },
        { key: 'period', label: 'Period' },
        { key: 'order_index', label: 'Order' },
      ]}
      defaultValues={{
        number: '',
        title: '',
        period: '',
        summary: '',
        body: '',
        image_url: null,
        order_index: 13,
      }}
    />
  )
}
