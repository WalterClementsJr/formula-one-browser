import { marked } from 'marked';

const rawContent = import.meta.glob('/content/drivers/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const htmlCache = new Map();

export function getDriverContent(id) {
  if (htmlCache.has(id)) {
    return htmlCache.get(id);
  }

  const raw = rawContent[`/content/drivers/${id}.md`];
  const html = raw === undefined ? null : marked.parse(raw);
  htmlCache.set(id, html);
  return html;
}

export function getDriverContentIds() {
  return Object.keys(rawContent).map((path) => path.split('/').pop().replace(/\.md$/, ''));
}
