import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { codeInput } from '@sanity/code-input';
import { schemaTypes } from './schemas';
import { structure } from './structure';

export default defineConfig({
  name: 'default',
  title: 'laurenashpole',
  projectId: 'm9nd93xl',
  dataset: 'production',
  plugins: [structureTool({ structure }), visionTool(), codeInput()],
  schema: {
    types: schemaTypes,
  },
});
