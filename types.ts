
export interface Lesson {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  task: string;
  initialHtml: string;
  initialCss: string;
  initialJs: string;
  solutionKeywords: string[];
}

export interface UserCode {
  html: string;
  css: string;
  js: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
