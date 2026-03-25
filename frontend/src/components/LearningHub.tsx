import { useState } from 'react';
import { BookOpen, CheckCircle, Circle } from 'lucide-react';

interface Module {
  id: number;
  title: string;
  description: string;
  content: string;
  completed?: boolean;
}

export default function LearningHub() {
  const [activeModule, setActiveModule] = useState<Module | null>(null);

  const modules: Module[] = [
    {
      id: 1,
      title: 'Java Basics',
      description: 'Variables, Data Types, and Operators',
      content: '### Java Variables\nIn Java, every variable must be declared with a data type.\n\n```java\nint myNum = 5;\nfloat myFloatNum = 5.99f;\nchar myLetter = \'D\';\nboolean myBool = true;\nString myText = "Hello";\n```',
      completed: true
    },
    {
      id: 2,
      title: 'Control Flow',
      description: 'If-else branching and loops',
      content: '### Loops\nThe `for` loop is used when you know how many times the script should run.\n\n```java\nfor (int i = 0; i < 5; i++) {\n  System.out.println(i);\n}\n```'
    },
    {
      id: 3,
      title: 'Object-Oriented Programming',
      description: 'Classes, Objects, Inheritance',
      content: '### Classes and Objects\nJava is an object-oriented programming language.\n\n```java\npublic class Main {\n  int x = 5;\n\n  public static void main(String[] args) {\n    Main myObj = new Main();\n    System.out.println(myObj.x);\n  }\n}\n```'
    }
  ];

  return (
    <div className="flex h-full bg-dark-bg border border-dark-border rounded-xl overflow-hidden shadow-2xl">
      <div className="w-1/3 border-r border-dark-border bg-[#181818] flex flex-col">
        <div className="p-4 border-b border-dark-border bg-dark-surface relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary opacity-20 blur-2xl rounded-full pointer-events-none"></div>
          <h2 className="text-gray-200 font-semibold tracking-wide flex items-center relative z-10">
            <BookOpen className="w-5 h-5 mr-3 text-primary" />
            Learning Modules
          </h2>
        </div>
        <div className="flex-1 overflow-auto p-3 space-y-3">
          {modules.map(mod => (
            <div 
              key={mod.id} 
              onClick={() => setActiveModule(mod)}
              className={`p-4 rounded-xl cursor-pointer transition border ${activeModule?.id === mod.id ? 'bg-primary bg-opacity-10 border-primary border-opacity-30 shadow-inner' : 'hover:bg-[#2a2a2a] border-transparent bg-dark-bg bg-opacity-50'}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className={`font-semibold ${activeModule?.id === mod.id ? 'text-primary' : 'text-gray-200'}`}>{mod.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{mod.description}</p>
                </div>
                {mod.completed ? <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5 shadow-sm rounded-full bg-dark-bg" /> : <Circle className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-dark-surface p-8 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-5 blur-[100px] pointer-events-none"></div>
        {activeModule ? (
          <div className="max-w-3xl mx-auto relative z-10 animate-fade-in">
            <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">{activeModule.title}</h1>
            <p className="text-xl text-primary-light opacity-80 mb-8 pb-8 border-b border-dark-border font-medium">{activeModule.description}</p>
            
            <div className="prose prose-invert max-w-none text-gray-300">
              <pre className="bg-[#111] p-6 rounded-xl whitespace-pre-wrap font-sans text-[16px] border border-dark-border leading-loose shadow-inner text-gray-200">
                {activeModule.content}
              </pre>
            </div>
            
            <div className="mt-12 flex justify-end">
               <button className="px-6 py-3 font-bold bg-[#1a1a1a] border border-dark-border text-gray-300 rounded-lg hover:bg-dark-bg hover:text-white transition shadow flex items-center group">
                 Mark as Completed 
                 <CheckCircle className="w-5 h-5 ml-2 text-gray-500 group-hover:text-green-500 transition" />
               </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center relative z-10">
             <div className="text-center max-w-md">
                <div className="w-24 h-24 bg-dark-bg rounded-[2rem] mx-auto mb-6 border border-dark-border flex items-center justify-center rotate-3 shadow-2xl">
                  <BookOpen className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-extrabold text-white mb-4 tracking-tight">Learning Hub</h2>
                <p className="text-gray-400 text-lg">Select a module from the sidebar to start your Java learning journey.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
