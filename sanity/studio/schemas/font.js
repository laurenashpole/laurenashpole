import { StringIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'font',
  title: 'Font',
  icon: StringIcon,
  type: 'document',
  fieldsets: [
    {
      name: 'prices',
      title: 'Prices',
      options: { columns: 2 },
    },
    {
      name: 'dates',
      title: 'Dates',
      options: { columns: 2 },
    },
  ],
  fields: [
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'name',
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-'),
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date_created',
      title: 'Created',
      type: 'string',
      fieldset: 'dates',
    }),
    defineField({
      name: 'date_modified',
      title: 'Modified',
      type: 'string',
      fieldset: 'dates',
    }),
    defineField({
      name: 'price',
      title: 'Default',
      type: 'number',
      fieldset: 'prices',
    }),
    defineField({
      name: 'sale_price',
      title: 'Sale',
      type: 'number',
      fieldset: 'prices',
    }),
    defineField({
      name: 'description',
      type: 'text',
    }),
    defineField({
      name: 'distributors',
      type: 'array',
      of: [
        {
          title: 'Distributor',
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              options: {
                list: [
                  { title: 'Creative Market', value: 'Creative Market' },
                  { title: 'MyFonts', value: 'MyFonts' },
                  { title: 'Creative Fabrica', value: 'Creative Fabrica' },
                  { title: 'Fontspring', value: 'Fontspring' },
                  { title: 'Etsy', value: 'Etsy' },
                  { title: 'Font Bundles', value: 'Font Bundles' },
                  { title: 'So Fontsy', value: 'So Fontsy' },
                ],
              },
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'fontTag' }],
        },
      ],
    }),
    defineField({
      name: 'images',
      type: 'object',
      options: {
        collapsible: true,
      },
      fields: [
        defineField({
          name: 'gallery',
          type: 'array',
          of: [{ type: 'imageAlt' }],
        }),
        defineField({
          name: 'pinterest',
          type: 'image',
        }),
      ],
    }),
    defineField({
      name: 'previews',
      type: 'object',
      options: {
        collapsible: true,
      },
      fields: [
        defineField({
          name: 'files',
          type: 'array',
          of: [{ type: 'file' }],
        }),
        defineField({
          name: 'css',
          title: 'CSS',
          type: 'text',
        }),
        defineField({
          name: 'alternate_style',
          title: 'Alternate Classes',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'downloads',
      type: 'object',
      options: {
        collapsible: true,
      },
      fields: [
        defineField({
          name: 'commercial',
          type: 'object',
          fields: [
            defineField({
              name: 'file',
              type: 'file',
            }),
            defineField({
              name: 'features',
              title: 'Features',
              type: 'array',
              of: [{ type: 'string' }],
              options: {
                list: [
                  { title: 'TrueType Font', value: 'TrueType Font' },
                  { title: 'OpenType Font', value: 'OpenType Font' },
                  { title: 'Web Font Kit', value: 'Web Font Kit' },
                  {
                    title: 'Additional Characters',
                    value: 'Additional Characters',
                  },
                ],
              },
            }),
          ],
        }),
        defineField({
          name: 'personal',
          type: 'object',
          fields: [
            defineField({
              name: 'file',
              type: 'file',
            }),
            defineField({
              name: 'features',
              title: 'Features',
              type: 'array',
              of: [{ type: 'string' }],
              options: {
                list: [
                  { title: 'TrueType Font', value: 'TrueType Font' },
                  { title: 'OpenType Font', value: 'OpenType Font' },
                ],
              },
            }),
          ],
        }),
      ],
    }),
  ],
});
