import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { collectPosts, createRss } from '../src/lib/post-parser';

/** Build tooling only; never imported by the application / Worker. */
export function rssPlugin(): Plugin {
  let root = '';
  const generate = () => {
    const directory = resolve(root, 'src/content/posts');
    const files = Object.fromEntries(readdirSync(directory).filter(name => name.endsWith('.md')).map(name => [name, readFileSync(resolve(directory, name), 'utf8')]));
    writeFileSync(resolve(root, 'public/rss.xml'), createRss(collectPosts(files), 'https://artem-after-dark.lovable.app'));
  };
  return {
    name: 'local-markdown-rss',
    configResolved(config) { root = config.root; generate(); },
    buildStart() { generate(); },
    configureServer(server) {
      const directory = resolve(root, 'src/content/posts');
      server.watcher.add(directory);
      const update = (file: string) => { if (file.startsWith(directory) && file.endsWith('.md')) generate(); };
      server.watcher.on('add', update).on('change', update).on('unlink', update);
      server.httpServer?.once('close', () => {
        server.watcher.off('add', update).off('change', update).off('unlink', update);
      });
    },
  };
}