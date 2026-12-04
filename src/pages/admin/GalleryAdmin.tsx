/* Admin CRUD page for the photo gallery. */
import { CrudManager } from '@/components/admin/CrudManager'

export function GalleryAdmin() {
  return (
    <CrudManager
      table="gallery_images"
      title="Gallery"
      entityLabel="photo"
      description="Upload photos and organise them into albums."
      orderBy="order_index"
      searchKeys={['title', 'album']}
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'album', label: 'Album', type: 'text', help: 'e.g. Portraits, Work, Events' },
        { name: 'order_index', label: 'Order', type: 'number' },
        { name: 'image_url', label: 'Photo', type: 'image', folder: 'gallery', fullWidth: true },
        { name: 'caption', label: 'Caption', type: 'textarea', fullWidth: true },
        {
          name: 'hero',
          label: 'Show in homepage hero',
          type: 'boolean',
          help: 'Yes rotates this photo through the homepage background slideshow.',
        },
      ]}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'album', label: 'Album' },
        { key: 'hero', label: 'Hero' },
        { key: 'order_index', label: 'Order' },
      ]}
      defaultValues={{
        title: '',
        caption: '',
        image_url: '',
        album: 'General',
        order_index: 10,
        hero: false,
      }}
    />
  )
}
