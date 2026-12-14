import { TokenIcon } from '@sanity/icons';

export default {
  name: 'affiliate',
  title: 'Affiliate',
  icon: TokenIcon,
  type: 'document',
  initialValue: {
    is_active: false,
  },
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Name',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'is_active',
      type: 'boolean',
      title: 'Active',
    },
    {
      name: 'banners',
      type: 'object',
      title: 'Banners',
      fields: [
        {
          name: 'mobile',
          title: 'Mobile',
          type: 'banner',
        },
        {
          name: 'desktop',
          title: 'Desktop',
          type: 'banner',
        },
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          validation: (rule) => rule.required(),
        },
      ],
    },
    {
      name: 'dashboard',
      type: 'object',
      title: 'Dashboard',
      fields: [
        {
          name: 'url',
          type: 'url',
          title: 'URL',
        },
        {
          name: 'lastVisit',
          type: 'date',
          title: 'Last Visit',
        },
        {
          name: 'notes',
          type: 'text',
          title: 'Notes',
        },
      ],
    },
  ],
};
