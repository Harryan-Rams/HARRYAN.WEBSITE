/* Admin CRUD page for private personal memories. */
import { CrudManager } from '@/components/admin/CrudManager'

export function MemoriesAdmin() {
  return (
    <CrudManager
      table="memories"
      title="Personal Memories"
      entityLabel="memory"
      description="Private memories. These are never shown on the public website."
      orderBy="order_index"
      searchKeys={['title', 'category']}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'category', label: 'Category', type: 'text' },
        { name: 'order_index', label: 'Order', type: 'number' },
        { name: 'image_url', label: 'Photo', type: 'image', folder: 'memories', fullWidth: true },
        { name: 'content', label: 'Memory', type: 'longtext', fullWidth: true },
      ]}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'date', label: 'Date' },
        { key: 'order_index', label: 'Order' },
      ]}
      defaultValues={{
        title: '',
        content: '',
        date: '',
        image_url: null,
        category: 'Private',
        order_index: 10,
      }}
    />
  )
}
