/* Admin CRUD page for projects. */
import { CrudManager } from '@/components/admin/CrudManager'

export function ProjectsAdmin() {
  return (
    <CrudManager
      table="projects"
      title="Projects"
      entityLabel="project"
      orderBy="order_index"
      searchKeys={['title', 'category']}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'slug', label: 'Slug', type: 'text', required: true, help: 'URL-friendly id, e.g. h-bank' },
        { name: 'category', label: 'Category', type: 'text' },
        {
          name: 'status',
          label: 'Status',
          type: 'select',
          options: [
            { label: 'Active', value: 'active' },
            { label: 'Completed', value: 'completed' },
            { label: 'Planned', value: 'planned' },
          ],
        },
        { name: 'featured', label: 'Featured on home', type: 'boolean' },
        { name: 'order_index', label: 'Order', type: 'number' },
        { name: 'summary', label: 'Summary', type: 'textarea', fullWidth: true },
        { name: 'description', label: 'Description', type: 'longtext', fullWidth: true },
        { name: 'tags', label: 'Tags', type: 'tags', help: 'Comma separated', fullWidth: true },
        { name: 'link', label: 'Link', type: 'url', fullWidth: true },
        { name: 'image_url', label: 'Project image', type: 'image', folder: 'projects', fullWidth: true },
      ]}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'status', label: 'Status' },
        { key: 'featured', label: 'Featured' },
      ]}
      defaultValues={{
        title: '',
        slug: '',
        category: '',
        summary: '',
        description: '',
        image_url: null,
        tags: [],
        link: null,
        status: 'active',
        featured: false,
        order_index: 10,
      }}
    />
  )
}
