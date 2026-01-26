// ./src/theme/MDXComponents/index.js - Custom MDX components for enhanced content display

import React from 'react';
import OriginalMDXComponents from '@theme-original/MDXComponents';
import Heading from '@site/src/components/Typography/Heading';
import Paragraph from '@site/src/components/Typography/Paragraph';
import CodeBlock from '@site/src/components/Typography/CodeBlock';

export default {
  ...OriginalMDXComponents,
  h1: (props) => <Heading level={1} {...props} />,
  h2: (props) => <Heading level={2} {...props} />,
  h3: (props) => <Heading level={3} {...props} />,
  h4: (props) => <Heading level={4} {...props} />,
  h5: (props) => <Heading level={5} {...props} />,
  h6: (props) => <Heading level={6} {...props} />,
  p: (props) => <Paragraph {...props} />,
  pre: (props) => {
    // Check if this is a code block with language
    const codeChild = React.Children.toArray(props.children)[0];
    if (codeChild && codeChild.type === 'code') {
      const langMatch = codeChild.props.className?.match(/language-(\w+)/);
      const language = langMatch ? langMatch[1] : 'text';

      // Extract code content
      const codeContent = codeChild.props.children || '';

      return <CodeBlock code={codeContent} language={language} {...props} />;
    }
    return <OriginalMDXComponents.pre {...props} />;
  },
  code: (props) => {
    // If it's an inline code element (doesn't have a parent pre tag), render differently
    if (!props.className) {
      return <code className="inlineCode" {...props} />;
    }
    return <OriginalMDXComponents.code {...props} />;
  }
};