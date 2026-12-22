import { VariationTable } from 'tkz-tab-react'
import Editor from './Editor';
import { useEffect, useState } from 'react';
import { ClipboardPaste, Copy, WandSparkles } from 'lucide-react';
import { examples } from './examples';
import { ThemeToggle } from './ThemeToggle';
import {pretify as ptf } from './pretify';
import clsx from 'clsx';
import "tkz-tab-react/style.css";
import 'katex/dist/katex.min.css';

function App() {
  const [input, setInput] =
    useState<string>(examples["default"]);
const [isDark, setIsDark] = useState<boolean>(
  () => localStorage.getItem('theme') === 'dark' 
);
useEffect(() => {
  localStorage.setItem('theme', isDark ? 'dark' : 'light'); // write on change
}, [isDark]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      let btn: HTMLElement | null = (
        (e.target as HTMLElement) || null
      )?.closest('.try-it');
      if (btn) {
        let exampleId = btn.dataset['exampleId'];
        if (exampleId && exampleId in examples) {
          setInput(examples[exampleId]);
        }
      }
    }

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  function copyToClipBoard(text: string) {
    navigator.clipboard.writeText(text);
  }
  function pasteFromClipBoard() {
    navigator.clipboard.readText().then((text) => {
      setInput(text);
    });
  }
  function pretify(text: string) {
    setInput(ptf(text));
  }

  return (
    <>
      <div className={clsx("editor", isDark && "dark")}>
        <div className='clipboard-actions'>
          <button className='paste-button' onClick={pasteFromClipBoard}>
            <ClipboardPaste size={16} />
            Paste
          </button>
          <button className='pretify-button' onClick={() => { pretify(input) }}>
            <WandSparkles size={16} />
            Pretify
          </button>
          <button className='copy-button' onClick={() => { copyToClipBoard(input) }}>
            <Copy size={16} />
            Copy
          </button>
        </div>
        <Editor input={input} setInput={setInput} theme={isDark ? 'dark' : 'light'} />
      </div>
      <div className="preview">
        <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
        <VariationTable inputText={input} theme={isDark ? 'dark' : 'light'} />
      </div>
    </>
  );
}
export default App;
