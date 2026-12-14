import { defineField } from 'sanity';

export default defineField({
  name: 'imageAlt',
  type: 'image',
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
    }),
  ],
});
