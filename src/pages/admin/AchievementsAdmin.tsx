/* Admin CRUD page for achievements. */
import { CrudManager } from '@/components/admin/CrudManager'

export function AchievementsAdmin() {
  return (
    <CrudManager
      table="achievements"
      title="Achievements"
      entityLabel="achievement"
      orderBy="order_index"
      searchKeys={['title', 'category']}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'text' },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'icon', label: 'Icon name', type: 'text', help: 'e.g. Award, Heart, Radio, Star' },
        { name: 'order_index', label: 'Order', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      ]}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'date', label: 'Date' },
        { key: 'order_index', label: 'Order' },
      ]}
      defaultValues={{
        title: '',
        description: '',
        date: '',
        category: '',
        icon: null,
        order_index: 10,
      }}
    />
  )
}
