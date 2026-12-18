import { useEffect } from 'react';

export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    const fullTitle = title === 'Home'
      ? 'Vincent Stanley Azubuike — Web Developer, Virtual Assistant & Graphics Designer'
      : `${title} — Vincent Stanley Azubuike`;
    document.title = fullTitle;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}