export const canvas = { width: 760, height: 860 };

// Each row follows the order of the five primary technologies.
// Coordinates are measured in pixels on the normalized WebP canvas.
export const fingertips = [
  [],
  [[302, 119]],
  [[297, 111], [470, 99]],
  [[190, 123], [325, 67], [480, 104]],
  [[213, 128], [342, 75], [494, 99], [604, 238]],
  [[246, 117], [385, 67], [499, 101], [637, 232], [107, 396]],
];

export const technologies = [
  ['Flutter', 'flutter', 'I build the screens you tap and swipe through. In Past Papers, I used Flutter to put a question and its memo one tap apart.', 'Mobile development'],
  ['.NET', 'dotnetcore', 'I use C# and .NET to write APIs. When you pick a topic in Past Papers, the API finds the questions that belong to it.', 'Backend development'],
  ['PostgreSQL', 'postgresql', 'I use PostgreSQL to connect the pieces of an app. In China City, that means keeping track of which shop has an item and how many are in stock.', 'Databases'],
  ['Supabase', 'supabase', 'Supabase gives me a database and a way to sign people in. In OKAE, I use it to connect passengers with nearby drivers.', 'Backend services'],
  ['GitHub', 'github', 'I share code on GitHub so teammates can see what changed, ask questions and suggest improvements.', 'Collaboration'],
  ['Docker', 'docker', 'I use Docker to run services locally so I can try things out with the same setup across machines.', 'Development environments'],
  ['Python', 'python', 'I use Python to prepare past exam papers for the app. It helps me organise questions and their memos before they reach learners.', 'Automation'],
  ['Firebase', 'firebase', 'In Safe Signal, I use Firebase Cloud Messaging to let trusted contacts know when someone sends an SOS.', 'Push notifications'],
  ['Figma', 'figma', 'I use Figma to sketch out screens and try different ways of moving between them before I start coding.', 'Interface design'],
  ['Git', 'git', 'I use Git to try an idea on a branch, compare it with the working version and keep the changes I like.', 'Version control'],
  ['Visual Studio Code', 'vscode', 'When an app behaves strangely, I use breakpoints in VS Code to step through the code and see where things go wrong.', 'Development and debugging'],
  ['JavaScript', 'javascript', 'Every time you scroll and another finger opens, JavaScript picks the next photo and moves the logos into place.', 'Web development'],
  ['HTML', 'html5', 'I use HTML to give each page its structure. The logos on this hand are buttons, so you can explore them with a keyboard too.', 'Web development'],
  ['CSS', 'css3', 'I use CSS to adapt layouts to different screens. On a phone, the project screenshots move above the story and the tools line up in three columns.', 'Responsive design'],
  ['Dart', 'dart', 'I write my Flutter apps in Dart. In OKAE, I use it to handle what happens when a passenger sends a signal.', 'Mobile development'],
  ['C#', 'csharp', 'I use C# to write the logic behind my .NET APIs, including how I find past exam questions for a particular topic.', 'Backend development'],
];

// Percentage coordinates in the full scene, independent of hand scale.
export const surroundingPositions = [
  [9, 12], [8, 61], [12, 79], [91, 10], [92, 46], [88, 79],
  [9, 29], [28, 91], [72, 91], [92, 62], [92, 27],
];

