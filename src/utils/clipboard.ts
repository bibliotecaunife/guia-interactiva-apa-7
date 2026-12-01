import { TextSegment } from '../types/apa';

export function segmentsToPlainText(segments: TextSegment[]): string {
  return segments.map((s) => s.text).join('');
}

export function segmentsToHtml(segments: TextSegment[]): string {
  const inner = segments
    .map((s) => {
      const escaped = s.text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return s.italic ? `<em>${escaped}</em>` : escaped;
    })
    .join('');
  return `<p style="font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 2; padding-left: 1.27cm; text-indent: -1.27cm;">${inner}</p>`;
}

export async function copySegmentsToClipboard(segments: TextSegment[]): Promise<boolean> {
  const plain = segmentsToPlainText(segments);
  const html = segmentsToHtml(segments);
  return copyRichText(plain, html);
}

export async function copyPlainText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  return fallbackCopy(text);
}

export async function copyRichText(plain: string, html: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof ClipboardItem !== 'undefined' && window.isSecureContext) {
      const item = new ClipboardItem({
        'text/plain': new Blob([plain], { type: 'text/plain' }),
        'text/html': new Blob([html], { type: 'text/html' }),
      });
      await navigator.clipboard.write([item]);
      return true;
    }
  } catch {
    // Fallback to plain text if ClipboardItem fails
  }
  return copyPlainText(plain);
}

export async function copyReferenceList(list: TextSegment[][]): Promise<boolean> {
  const plain = list.map(segmentsToPlainText).join('\n\n');
  const html = list.map(segmentsToHtml).join('\n');
  return copyRichText(plain, html);
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
