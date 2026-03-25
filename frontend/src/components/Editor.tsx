import { useState } from 'react';
import { Editor as MonacoEditor } from '@monaco-editor/react';
import { Play, Code2, Terminal } from 'lucide-react';

const DEFAULT_CODE = `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, JavaLearn!");\n    }\n}`;

export default function Editor() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const runCode = async () => {
    setIsRunning(true); setOutput('Starting JVM environment...\nCompiling code...');
    try {
      const res = await fetch('http://localhost:5000/api/snippets/run', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code })
      });
      const data = await res.json();
      setOutput(data.stderr ? `Error:\n${data.stderr}` : (data.stdout || data.output || 'Process exited with 0'));
    } catch (e: any) {
      setOutput('Failed to execute: ' + e.message);
    } finally { setIsRunning(false); }
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#0D0E15]">
      <div className="flex items-center justify-between px-8 py-5 bg-[#141620] border-b border-[#212433]">
        <div className="flex items-center">
          <Code2 className="text-primary-light w-8 h-8 mr-4" />
          <h2 className="text-xl font-black text-white tracking-wide">Main.java</h2>
        </div>
        <button onClick={runCode} disabled={isRunning} className="flex items-center px-8 py-3 font-bold text-white bg-primary hover:bg-primary-light rounded-xl transition shadow-xl shadow-primary/25 disabled:opacity-50">
          <Play className={`w-6 h-6 mr-3 ${isRunning ? 'animate-pulse' : ''}`} />
          {isRunning ? 'Running...' : 'Run Code'}
        </button>
      </div>
      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        <div className="flex-1 border-r border-[#1a1c28] min-w-0">
          <MonacoEditor height="100%" language="java" theme="vs-dark" value={code} onChange={v => setCode(v||'')} options={{ minimap: { enabled: false }, fontSize: 18, fontFamily: '"Fira Code", Consolas, monospace', padding: { top: 32 }, scrollBeyondLastLine: false, wordWrap: 'on', lineNumbersMinChars: 4 }} />
        </div>
        <div className="w-full md:w-[600px] bg-[#0A0B10] flex flex-col min-h-0">
          <div className="px-6 py-5 bg-[#11131c] border-b border-[#1a1c28] flex items-center shadow-lg z-10">
            <Terminal className="text-gray-500 w-6 h-6 mr-4" />
            <h3 className="font-black text-gray-300 tracking-widest text-sm uppercase">Terminal Output</h3>
          </div>
          <div className="p-8 flex-1 overflow-auto font-mono text-lg whitespace-pre-wrap text-[#4ade80] leading-loose">
            {output}
          </div>
        </div>
      </div>
    </div>
  );
}
