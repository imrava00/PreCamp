import { Fragment, useMemo, type ReactNode } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type NodeToken =
  | { type: 'text'; value: string }
  | { type: 'inline'; value: string }
  | { type: 'display'; value: string }
  | { type: 'bold'; children: NodeToken[] }
  | { type: 'italic'; children: NodeToken[] };

function findClosingDelimiter(input: string, delim: '$' | '$$' | '\\)' | '\\]', start: number): number {
  let j = start;
  while (j < input.length) {
    if ((delim === '$' || delim === '$$') && input[j] === '\\' && input[j + 1] === '$') {
      j += 2;
      continue;
    }
    if (delim === '$$' && input[j] === '$' && input[j + 1] === '$') {
      return j;
    }
    if (delim === '$' && input[j] === '$') {
      return j;
    }
    if (delim === '\\)' && input[j] === '\\' && input[j + 1] === ')') {
      return j;
    }
    if (delim === '\\]' && input[j] === '\\' && input[j + 1] === ']') {
      return j;
    }
    j += 1;
  }
  return -1;
}

const FORMAT_TAGS: { open: string; close: string; type: 'bold' | 'italic' }[] = [
  { open: '<strong>', close: '</strong>', type: 'bold' },
  { open: '<b>', close: '</b>', type: 'bold' },
  { open: '<em>', close: '</em>', type: 'italic' },
  { open: '<i>', close: '</i>', type: 'italic' },
];

/**
 * Parses text containing KaTeX math ($...$, $$...$$, \(...\), \[...\])
 * and semantic formatting tags (<strong>/<b>, <em>/<i>) into a safe AST
 * without raw HTML injection on prose or raw asterisk markdown.
 */
function parseRichMath(input: string): NodeToken[] {
  const tokens: NodeToken[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      tokens.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    // Escaped dollar sign outside math: \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math: $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = findClosingDelimiter(input, '$$', i + 2);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Display math: \[...\]
    if (input[i] === '\\' && input[i + 1] === '[') {
      const end = findClosingDelimiter(input, '\\]', i + 2);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math: \(...\)
    if (input[i] === '\\' && input[i + 1] === '(') {
      const end = findClosingDelimiter(input, '\\)', i + 2);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'inline', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math: $...$
    if (input[i] === '$') {
      const end = findClosingDelimiter(input, '$', i + 1);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'inline', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    // Semantic bold / italic tags (recursively supporting nested math)
    if (input[i] === '<') {
      let matchedTag = false;
      for (const tag of FORMAT_TAGS) {
        if (input.startsWith(tag.open, i)) {
          const closeIdx = input.indexOf(tag.close, i + tag.open.length);
          if (closeIdx !== -1) {
            flushText();
            const inner = input.slice(i + tag.open.length, closeIdx);
            tokens.push({ type: tag.type, children: parseRichMath(inner) });
            i = closeIdx + tag.close.length;
            matchedTag = true;
            break;
          }
        }
      }
      if (matchedTag) continue;
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return tokens;
}

function renderTokens(tokens: NodeToken[], keyPrefix = ''): ReactNode[] {
  return tokens.map((tok, idx) => {
    const key = `${keyPrefix}${idx}`;
    if (tok.type === 'text') {
      return <Fragment key={key}>{tok.value}</Fragment>;
    }
    if (tok.type === 'bold') {
      return (
        <strong key={key} className="font-semibold text-navy-dark">
          {renderTokens(tok.children, `${key}-b-`)}
        </strong>
      );
    }
    if (tok.type === 'italic') {
      return (
        <em key={key} className="italic">
          {renderTokens(tok.children, `${key}-i-`)}
        </em>
      );
    }
    const normalizedMath = tok.value.replace(/\\t?frac(?![a-zA-Z])/g, '\\dfrac');
    const html = katex.renderToString(normalizedMath, {
      displayMode: tok.type === 'display',
      throwOnError: false,
      strict: 'ignore',
      output: 'htmlAndMathml',
    });
    if (tok.type === 'display') {
      return (
        <span
          key={key}
          className="math-display my-4 block max-w-full overflow-visible text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return (
      <span
        key={key}
        className="math-inline"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}

/**
 * Strips math delimiters and semantic formatting tags for plain-text clipboard exports.
 */
export function stripMathFormatting(text: string): string {
  return text
    .replace(/<\/?(?:strong|b|em|i)>/g, '')
    .replace(/\$\$([\s\S]*?)\$\$/g, '$1')
    .replace(/\$([^$]*)\$/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
    .replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\pi/g, 'π')
    .replace(/\\tau/g, 'τ');
}

export function formatUnitLatex(unit: string): string {
  switch (unit) {
    case 'cm':
      return '$\\text{cm}$';
    case 'cm²':
      return '$\\text{cm}^2$';
    case 'm':
      return '$\\text{m}$';
    case 'm²':
      return '$\\text{m}^2$';
    case '°':
      return '$^\\circ$';
    case '%':
      return '$\\%$';
    case 'L':
      return '$\\text{L}$';
    case '$':
      return '$\\$$';
    default:
      return `$\\text{${unit}}$`;
  }
}

export function MathText({ text, className = '' }: MathTextProps) {
  const tokens = useMemo(() => parseRichMath(text), [text]);

  return (
    <span className={`math-text ${className}`.trim()}>
      {renderTokens(tokens)}
    </span>
  );
}
