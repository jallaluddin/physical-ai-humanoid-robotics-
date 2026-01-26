// ./src/components/Typography/CodeBlock.jsx - Custom code block component for enhanced typography

import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function CodeBlock({
  code,
  language = 'text',
  showLineNumbers = false,
  copyButton = true,
  fileName,
  className,
  children,
  ...props
}) {
  const codeBlockClasses = clsx(
    'typography-code-block',
    className,
    styles.codeBlock,
    showLineNumbers && styles.codeBlockWithLineNumbers
  );

  const codeClasses = clsx(
    'typography-code',
    styles.code,
    `language-${language}`
  );

  const displayCode = code || children || '';

  return (
    <div className={codeBlockClasses}>
      {fileName && (
        <div className={clsx('code-block-filename', styles.codeBlockFilename)}>
          {fileName}
        </div>
      )}

      <div className={clsx('code-block-wrapper', styles.codeBlockWrapper)}>
        <pre className={clsx('code-block-pre', styles.pre)}>
          <code className={codeClasses} {...props}>
            {displayCode}
          </code>
        </pre>

        {copyButton && (
          <button
            className={clsx('code-block-copy', styles.copyButton)}
            onClick={() => navigator.clipboard.writeText(displayCode)}
            aria-label="Copy code to clipboard"
          >
            📋
          </button>
        )}
      </div>
    </div>
  );
}