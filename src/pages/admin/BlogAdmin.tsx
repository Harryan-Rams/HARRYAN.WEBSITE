/* Admin CRUD page for blog posts. */
import { CrudManager } from '@/components/admin/CrudManager'

export function BlogAdmin() {
  return (
    <CrudManager
      table="blog_posts"
      title="Blog Posts"
      entityLabel="post"
      orderBy="published_at"
      searchKeys={['title', 'excerpt']}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'slug', label: 'Slug', type: 'text', required: true, help: 'URL-friendly id' },
        {
          name: 'status',
          label: 'Status',
          type: 'select',
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'Published', value: 'published' },
          ],
        },
        { name: 'published_at', label: 'Published date', type: 'date' },
        { name: 'tags', label: 'Tags', type: 'tags', help: 'Comma separated', fullWidth: true },
        { name: 'cover_url', label: 'Cover image', type: 'image', folder: 'blog', fullWidth: true },
        { name: 'excerpt', label: 'Excerpt', type: 'textarea', fullWidth: true },
        { name: 'content', label: 'Post content', type: 'longtext', fullWidth: true },
      ]}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'status', label: 'Status' },
        { key: 'published_at', label: 'Published' },
      ]}
      defaultValues={{
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        cover_url: null,
        tags: [],
        status: 'draft',
        published_at: null,
      }}
    />
  )
}
