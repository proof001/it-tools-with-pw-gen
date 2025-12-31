import { Key } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.password-generator.title'),
  path: '/password-generator',
  description: translate('tools.password-generator.description'),
  keywords: ['password', 'generator', 'passphrase', 'secure', 'random', 'nist', 'entropy', 'wordlist', 'special', 'characters', 'numbers'],
  component: () => import('./password-generator.tool.vue'),
  icon: Key,
  createdAt: new Date('2025-12-31'),
});
