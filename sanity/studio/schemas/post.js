import { DocumentsIcon } from '@sanity/icons';

export default {
  name: 'post',
  title: 'Post',
  icon: DocumentsIcon,
  type: 'document',
  initialValue: {
    type: 'link',
    is_legacy: false,
    date: new Date().toISOString(),
  },
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'summary',
      type: 'string',
      title: 'Summary',
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-'),
      },
    },
    {
      name: 'pathname',
      type: 'slug',
      title: 'Pathname',
      options: {
        source: (doc) => [
          doc._id.replace('drafts.', ''),
          (doc.slug || {}).current,
        ],
        slugify: (input) =>
          `/post/${input[0]}${input[1] ? `/${input[1]}` : ''}`,
      },
    },
    {
      name: 'canonical_url',
      type: 'string',
      title: 'Canonical URL',
    },
    {
      name: 'bluesky_id',
      type: 'string',
      title: 'Bluesky ID',
    },
    {
      name: 'date',
      type: 'datetime',
      title: 'Date',
    },
    {
      name: 'state',
      type: 'string',
      title: 'State',
      options: {
        list: [
          { title: 'Published', value: 'published' },
          { title: 'Unpublished', value: 'unpublished' },
        ],
        layout: 'radio',
      },
    },
    {
      name: 'affiliate_links',
      type: 'boolean',
      title: 'Affiliate Links',
    },
    {
      name: 'tags',
      type: 'array',
      of: [{ type: 'string' }],
      title: 'Tags',
    },
    {
      name: 'is_legacy',
      type: 'boolean',
      title: 'Legacy',
      hidden: true,
    },
    {
      name: 'type',
      type: 'string',
      title: 'Type',
      options: {
        list: [
          { title: 'Link', value: 'link' },
          { title: 'Text', value: 'text' },
          { title: 'Photo', value: 'photo' },
          { title: 'Video', value: 'video' },
          { title: 'Answer', value: 'answer' },
        ],
      },
    },
    {
      name: 'url',
      type: 'string',
      title: 'Url',
      hidden: ({ document }) => document?.type !== 'link',
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
      hidden: ({ document }) => document?.type !== 'link',
    },
    {
      name: 'excerpt',
      type: 'string',
      title: 'Excerpt',
      hidden: ({ document }) => document?.type !== 'link',
    },
    {
      name: 'link_image',
      type: 'image',
      title: 'Link Image',
      hidden: ({ document }) => document?.type !== 'link',
    },
    {
      name: 'photos',
      type: 'array',
      of: [
        {
          type: 'image',
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
            },
          ],
        },
      ],
      title: 'Photos',
      hidden: ({ document }) => document?.type !== 'photo',
    },
    {
      name: 'caption',
      type: 'text',
      title: 'Caption',
      hidden: ({ document }) =>
        document?.type !== 'photo' && document?.type !== 'video',
    },
    {
      name: 'body',
      type: 'array',
      of: [
        {
          type: 'block',
          marks: {
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'External link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'Url',
                  },
                  {
                    title: 'Open in new tab',
                    name: 'blank',
                    type: 'boolean',
                  },
                ],
              },
              {
                name: 'internalLink',
                type: 'object',
                title: 'Internal link',
                fields: [
                  {
                    name: 'reference',
                    type: 'reference',
                    title: 'Reference',
                    to: [{ type: 'post' }],
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
            },
          ],
        },
        {
          name: 'code',
          type: 'code',
          title: 'Code',
        },
        {
          name: 'download',
          type: 'file',
          title: 'Download',
          fields: [
            {
              name: 'linkText',
              type: 'string',
              title: 'Link Text',
            },
          ],
        },
      ],
      title: 'Body',
      hidden: ({ document }) => document?.type !== 'text',
    },
    {
      name: 'video_type',
      type: 'string',
      title: 'Video Type',
      hidden: ({ document }) => document?.type !== 'video',
    },
    {
      name: 'video_id',
      type: 'string',
      title: 'Video ID',
      hidden: ({ document }) => document?.type !== 'video',
    },
    {
      name: 'thumbnail_url',
      type: 'string',
      title: 'Video Thumbnail Url',
      hidden: ({ document }) => document?.type !== 'video',
    },
    {
      name: 'answer',
      type: 'text',
      title: 'Answer',
      hidden: ({ document }) => document?.type !== 'answer',
    },
    {
      name: 'question',
      type: 'text',
      title: 'Question',
      hidden: ({ document }) => document?.type !== 'answer',
    },
    {
      name: 'asking_name',
      type: 'string',
      title: 'Asking Name',
      hidden: ({ document }) => document?.type !== 'answer',
    },
    {
      name: 'asking_url',
      type: 'string',
      title: 'Asking Url',
      hidden: ({ document }) => document?.type !== 'answer',
    },
  ],
};
