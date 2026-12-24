import type { DimensionKey } from './supabase';

export interface QuestionOption {
  text: string;
  /** Which aptitude dimension this option signals (optional for neutral options). */
  dimension?: DimensionKey;
  /** Career categories this option directly boosts in the results. */
  careerHints?: string[];
  /** Renders a text box so the student can type their own answer. */
  isOther?: boolean;
}

export interface Question {
  id: string;
  text: string;
  hint?: string;
  /** Ordered options; the student may select several. */
  options: QuestionOption[];
}

// 10 multi-select questions. Each option maps to one of the five aptitude
// dimensions (analytical, creative, social, technical, business). The last
// question ("goal") carries careerHints that directly boost matching careers.
export const QUESTIONS: Question[] = [
  {
    id: 'activity',
    text: 'Which of these activities do you enjoy?',
    hint: 'Select all that apply',
    options: [
      { text: 'Solving puzzles with logic and code', dimension: 'technical' },
      { text: 'Designing visuals, posters, or layouts', dimension: 'creative' },
      { text: 'Helping friends or people with their problems', dimension: 'social' },
      { text: 'Analyzing numbers and spotting patterns', dimension: 'analytical' },
      { text: 'Planning events or small money-making ideas', dimension: 'business' },
      { text: 'Trying out new AI tools like ChatGPT, Gemini, or Copilot', dimension: 'analytical' },
      { text: 'Something else (type below)', isOther: true },
    ],
  },
  {
    id: 'subject',
    text: 'Which subjects do (or did) you enjoy or want to get stronger at?',
    hint: 'Pick every subject you like',
    options: [
      { text: 'Mathematics / Statistics', dimension: 'analytical' },
      { text: 'Art / Design / Media', dimension: 'creative' },
      { text: 'Psychology / How people think', dimension: 'social' },
      { text: 'Computer Science / Programming', dimension: 'technical' },
      { text: 'Artificial Intelligence / Data Science', dimension: 'analytical' },
      { text: 'Business / Economics / Marketing', dimension: 'business' },
      { text: 'Another subject (type below)', isOther: true },
    ],
  },
  {
    id: 'problem',
    text: 'When you face a hard problem, you prefer to…',
    hint: 'Select all that apply',
    options: [
      { text: 'Break it into small logical steps', dimension: 'analytical' },
      { text: 'Sketch or visualize ideas until one feels right', dimension: 'creative' },
      { text: 'Discuss it with friends or mentors', dimension: 'social' },
      { text: 'Build a quick version and test it', dimension: 'technical' },
      { text: 'Think about which solution pays off the most', dimension: 'business' },
      { text: 'Search online or ask an AI assistant for ideas', dimension: 'technical' },
    ],
  },
  {
    id: 'group',
    text: 'In a group project, you usually take the role of…',
    hint: 'Pick all roles that fit you',
    options: [
      { text: 'The analyst who organizes the work', dimension: 'analytical' },
      { text: 'The creative who designs the output', dimension: 'creative' },
      { text: 'The coordinator who keeps everyone together', dimension: 'social' },
      { text: 'The builder who codes or makes it happen', dimension: 'technical' },
      { text: 'The planner who tracks goals and deadlines', dimension: 'business' },
      { text: 'The presenter who explains it to the class', dimension: 'social' },
    ],
  },
  {
    id: 'tool',
    text: 'Which toolsets or skills would you love to master?',
    hint: 'Select all that interest you',
    options: [
      { text: 'Python, machine learning, AI models', dimension: 'analytical' },
      { text: 'Figma, design systems, prototyping', dimension: 'creative' },
      { text: 'Spreadsheets, dashboards, Excel/BI tools', dimension: 'business' },
      { text: 'React, web apps, databases, Git', dimension: 'technical' },
      { text: 'AI tools & prompt engineering (ChatGPT, APIs, automation)', dimension: 'technical' },
      { text: 'Cloud platforms, servers, DevOps', dimension: 'technical' },
      { text: 'Mobile app development', dimension: 'technical' },
    ],
  },
  {
    id: 'impact',
    text: 'What kind of impact do you want your work to have?',
    hint: 'Select all that matter to you',
    options: [
      { text: 'Discover insights that help people make decisions', dimension: 'analytical' },
      { text: 'Create designs or experiences people love', dimension: 'creative' },
      { text: 'Help people directly — teaching, support, health', dimension: 'social' },
      { text: 'Build products or apps used by thousands', dimension: 'technical' },
      { text: 'Grow a business, team, or my own income', dimension: 'business' },
      { text: 'Keep people safe — security, privacy, trust', dimension: 'analytical' },
    ],
  },
  {
    id: 'strength',
    text: 'Which of these are your strongest traits?',
    hint: 'Pick all that describe you',
    options: [
      { text: 'I am precise and think things through', dimension: 'analytical' },
      { text: 'I am imaginative and full of ideas', dimension: 'creative' },
      { text: 'I understand people and listen well', dimension: 'social' },
      { text: 'I learn new tech quickly and love building', dimension: 'technical' },
      { text: 'I am confident and can convince people', dimension: 'business' },
      { text: 'I am patient and never give up on a problem', dimension: 'analytical' },
    ],
  },
  {
    id: 'ideal_job',
    text: 'Your ideal workday includes…',
    hint: 'Select all that apply',
    options: [
      { text: 'Deep, focused work on a tough problem', dimension: 'analytical' },
      { text: 'Designing and iterating on visuals', dimension: 'creative' },
      { text: 'Meetings and teamwork with people', dimension: 'social' },
      { text: 'Writing code and shipping features', dimension: 'technical' },
      { text: 'Planning strategy and tracking results', dimension: 'business' },
      { text: 'Flexible hours and working from anywhere', dimension: 'business' },
    ],
  },
  {
    id: 'environment',
    text: 'What kind of workplace appeals to you?',
    hint: 'Select all that attract you',
    options: [
      { text: 'A tech company or startup building products', dimension: 'technical' },
      { text: 'A research lab or university', dimension: 'analytical' },
      { text: 'A creative agency or media house', dimension: 'creative' },
      { text: 'A big company with a corporate career path', dimension: 'business' },
      { text: 'An NGO or people-focused organization', dimension: 'social' },
      { text: 'My own company one day', dimension: 'business' },
    ],
  },
  {
    id: 'goal',
    text: 'Which of these careers attract you the most right now?',
    hint: 'Select all that interest you — this directly shapes your results',
    options: [
      { text: 'Software Developer / Web Developer', careerHints: ['Web Development'], dimension: 'technical' },
      { text: 'AI / Machine Learning Engineer', careerHints: ['AI/ML'], dimension: 'analytical' },
      { text: 'Data Scientist / Data Analyst', careerHints: ['Data Science'], dimension: 'analytical' },
      { text: 'UI/UX Designer', careerHints: ['Design'], dimension: 'creative' },
      { text: 'Cybersecurity Expert', careerHints: ['Cybersecurity'], dimension: 'analytical' },
      { text: 'Cloud / DevOps Engineer', careerHints: ['Cloud & DevOps'], dimension: 'technical' },
      { text: 'Mobile App Developer', careerHints: ['Mobile Development'], dimension: 'technical' },
      { text: 'Business / Management roles', dimension: 'business' },
      { text: 'A different career (type below)', isOther: true },
      { text: "Not sure yet — that's why I'm here" },
    ],
  },
];
