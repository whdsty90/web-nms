type LexicalNode = {
  type: string
  text?: string
  children?: LexicalNode[]
}

export function lexicalToText(lexical: unknown): string {
  if (!lexical || typeof lexical !== 'object') return ''
  const root = (lexical as { root?: LexicalNode }).root
  if (!root?.children) return ''
  return extractText(root.children).trim()
}

function extractText(nodes: LexicalNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === 'text') return node.text ?? ''
      if (node.children) return extractText(node.children)
      return ''
    })
    .join('\n')
}
