import { CogIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'settings',
  title: 'Settings',
  icon: CogIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'nextFont',
      title: 'Next Font',
      type: 'imageAlt',
    }),
  ],
});
