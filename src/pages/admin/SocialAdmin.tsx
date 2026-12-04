/* Admin CRUD page for social links. */
import { CrudManager } from '@/components/admin/CrudManager'
import { socialIconNames } from '@/components/ui/SocialIcon'

export function SocialAdmin() {
  return (
    <CrudManager
      table="social_links"
      title="Social Links"
      entityLabel="link"
      description="These links appear in the website footer."
      orderBy="order_index"
      fields={[
        { name: 'label', label: 'Label', type: 'text', required: true },
        { name: 'url', label: 'URL', type: 'url', required: true, fullWidth: true },
        {
          name: 'icon',
          label: 'Icon',
          type: 'select',
          options: socialIconNames.map((name) => ({ label: name, value: name })),
        },
        { name: 'order_index', label: 'Order', type: 'number' },
      ]}
      columns={[
        { key: 'label', label: 'Label' },
        { key: 'url', label: 'URL' },
        { key: 'icon', label: 'Icon' },
        { key: 'order_index', label: 'Order' },
      ]}
      defaultValues={{
        label: '',
        url: '',
        icon: 'Globe',
        order_index: 10,
      }}
    />
  )
}
