export function pretify(code: string): string {
  let block = '\\{[^{}]*\\}';
  for (let i = 0; i < 3; i++) block = `\\{(?:[^{}]|${block})*\\}`;

  const init = new RegExp(`\\\\tkzTabInit\\s*(\\[[^\\]]*\\])?\\s*(${block})\\s*(${block})`, 'g');

  return code
    .replace(/\r\n?/g, '\n')
    // commands (comments are skipped)
    .replace(/((?<!\\)%.*)|\s*(\\tkzTab[a-zA-Z]*)/g,
      (_, comment?: string, command?: string) => comment ?? `\n  ${command}`)
    // tkzTabInit blocks
    .replace(init, (_, options = '', rows: string, values: string) =>
      `\\tkzTabInit${options}\n    ${rows}\n    ${values}`)
    // math delimiters
    .replace(/(?<!\\)\\\[\s*/g, () => '\\[\n')
    .replace(/\s*(?<!\\)\\\]/g, () => '\n\\]')
    .replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (_, body: string) => `$$\n${body}\n$$`)
    .replace(/(?<![\\$])\$\s*(\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\})\s*\$(?!\$)/g,
      (_, body: string) => `$\n${body}\n$`)
    .replace(/[ \t]*\n?[ \t]*(\\end\{tikzpicture\})/g, '\n$1')
    // blank lines
    .replace(/\n([ \t]*\n)+/g, '\n')
    .replace(/^([ \t]*\n)+/, '')
    .trimEnd();
}
