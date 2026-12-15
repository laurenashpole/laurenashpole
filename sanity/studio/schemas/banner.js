import { defineField } from 'sanity';

export default defineField({
  name: 'banner',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      type: 'image',
      title: 'Image',
    }),
    defineField({
      name: 'imageUrl',
      type: 'url',
      title: 'Image URL',
    }),
    defineField({
      name: 'url',
      type: 'url',
      title: 'Url',
      validation: (rule) => rule.required(),
    }),
  ],
  options: {
    collapsible: true,
  },
  validation: (rule) =>
    rule.custom((value, context) => {
      if (!value.image && !value.imageUrl) {
        return 'Image or image URL is required';
      }

      return true;
    }),
});
