/* Admin CRUD page for the media portfolio. */
import { CrudManager } from '@/components/admin/CrudManager'

export function MediaAdmin() {
  return (
    <CrudManager
      table="media_items"
      title="Media Portfolio"
      entityLabel="media item"
      orderBy="order_index"
      searchKeys={['title', 'type']}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'type',
          label: 'Type',
          type: 'select',
          options: [
            { label: 'Video', value: 'video' },
            { label: 'Audio', value: 'audio' },
            { label: 'Photo', value: 'photo' },
            { label: 'Design', value: 'design' },
          ],
        },
        { name: 'year', label: 'Year', type: 'text' },
        { name: 'order_index', label: 'Order', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
        { name: 'thumbnail_url', label: 'Thumbnail', type: 'image', folder: 'media', fullWidth: true },
        {
          name: 'embed_url',
          label: 'Embed URL (YouTube / Vimeo)',
          type: 'url',
          help: 'Paste a YouTube or Vimeo link to embed it',
          fullWidth: true,
        },
        {
          name: 'media_url',
          label: 'Media file (video, audio or image)',
          type: 'file',
          accept: 'video/*,audio/*,image/*',
          folder: 'media',
          help: 'Upload a video, audio or image file, or paste a direct URL.',
          fullWidth: true,
        },
      ]}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'type', label: 'Type' },
        { key: 'year', label: 'Year' },
        { key: 'order_index', label: 'Order' },
      ]}
      defaultValues={{
        title: '',
        type: 'video',
        description: '',
        thumbnail_url: null,
        media_url: null,
        embed_url: null,
        year: '',
        order_index: 10,
      }}
    />
  )
}
