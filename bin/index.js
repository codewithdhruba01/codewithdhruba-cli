#!/usr/bin/env node

import inquirer from 'inquirer';
import chalk from 'chalk';
import gradient from 'gradient-string';
import boxen from 'boxen';
import ora from 'ora';
import open from 'open';
import terminalLink from 'terminal-link';

// Custom cyan-to-emerald gradient for branding matching Dhruba's website theme
const brandGradient = gradient('#00DC82', '#36E4DA', '#0090FF');

// ASCII Art Header
const asciiArt = `
  ____          _      __        ___ _   _     ____  _             _
 / ___|___   __| | ___ \\ \\      / (_) |_| |__ |  _ \\| |__  _ __ _  | |__   __ _
| |   / _ \\ / _\` |/ _ \\ \\ \\ /\\ / /| | __| '_ \\| | | | '_ \\| '__| | | '_ \\ / _\` |
| |__| (_) | (_| |  __/  \\ V  V / | | |_| | | | |_| | | | | |  | |_| |_) | (_| |
 \\____\\___/ \\__,_|\\___|   \\_/\\_/  |_|\\__||_| |_|____/|_| |_|_|   \\__|_.__/ \\__,_|
`;

// Helper to clear terminal
const clearScreen = () => {
  process.stdout.write('\x1Bc');
};

// Pause helper to wait for user to press enter
const pressEnterToContinue = async () => {
  console.log('\n');
  await inquirer.prompt([
    {
      type: 'input',
      name: 'continue',
      message: chalk.gray('Press Enter to go back to the main menu...'),
      prefix: '•',
    }
  ]);
};

// Welcome Banner
const showWelcomeBanner = () => {
  console.log(brandGradient(asciiArt));
  console.log(chalk.bold.gray('         Frontend Developer & Creative Coder'));
  console.log(chalk.green('          ● Available For Work\n'));
};

// Data Structures
const contactInfo = {
  email: 'pati.dhrubaraj@gmail.com',
  phone: '+91 9064644809',
  location: 'North Dumdum, Kolkata - 700065',
  website: 'https://codewithdhruba.in',
  github: 'https://github.com/codewithdhruba01',
  linkedin: 'https://www.linkedin.com/in/dhrubaraj-pati/',
  x: 'https://x.com/codewithdhruba',
  instagram: 'https://www.instagram.com/silent.coder5/'
};

const experiences = [
  {
    company: 'Upwork',
    role: 'Freelance Engineer',
    period: '2025 - Present',
    location: 'Remote',
    bullets: [
      'Built custom responsive websites for small businesses, including e-commerce and portfolio sites.',
      'Implemented SEO best practices, page load optimizations, and accessibility audits to boost visibility.',
    ],
    tech: 'React, Next.js, HTML5, CSS3, JavaScript, TypeScript, Node.js, Tailwind CSS, Shadcn'
  },
  {
    company: 'SpacECE India',
    role: 'Full Stack Developer (Intern)',
    period: 'Jan 2026 - Apr 2026',
    location: 'Pune, Maharashtra',
    bullets: [
      'Designed and developed secure RESTful APIs to support dynamic frontend features and ensure smooth data flow.',
      'Managed and optimized MySQL databases, schema design, and query performance tuning.',
      'Implemented secure user authentication, form validation, and robust exception-handling middleware.',
    ],
    tech: 'PHP, JavaScript, Python, MySQL, FastAPI, Node.js, Postman, AWS'
  },
  {
    company: 'Recode Hive',
    role: 'Technical Writer',
    period: 'May 2025 - Dec 2025',
    location: 'Australia (Remote)',
    bullets: [
      'Authored product documentation, guides, and tutorials, simplifying complex technical concepts into clear content.',
      'Recognized for quality contributions and received sponsorship from Recode Hive.',
      'Participated in issues tracking, pull requests, and code reviews following standard open-source workflows.',
    ],
    tech: 'MDX, Python, React, TypeScript, Node.js, Tailwind CSS'
  }
];

const projects = [
  {
    title: 'MultiCalc - Calculator',
    description: 'MultiCalc is a simple, fast, and user-friendly online calculator that makes everyday arithmetic easy and accessible for everyone.',
    github: 'https://github.com/codewithdhruba01/MultiCalc',
    demo: 'https://www.multicalc.site/',
    tags: 'React, TypeScript, Node.js, MDX, Motion, Vercel'
  },
  {
    title: 'Outfit Wallpaper Generator',
    description: 'Sleek and interactive tool for creating personalized phone wallpapers in preferred colors, offering gradient and solid choices.',
    github: 'https://github.com/codewithdhruba01/OutfitWallpaper',
    demo: 'https://outfitwallpaper.vercel.app/',
    tags: 'React, Tailwind CSS, TypeScript, Node.js, Vercel'
  },
  {
    title: 'GitHub Developer Tools',
    description: 'Advanced GitHub developer analytics: follower tracking, README designer, comparison, and automated documentation tool.',
    github: 'https://github.com/codewithdhruba01/GithubProtools',
    demo: 'https://githubprotools.vercel.app/',
    tags: 'React, Next.js, REST API, TypeScript, Shadcn, Vercel, Node.js'
  },
  {
    title: 'Dictionary - WebApp',
    description: 'A beautifully designed dictionary web app exploring meanings, pronunciations, usage examples, synonyms, and more.',
    github: 'https://github.com/codewithdhruba01/Dictionary_Website',
    demo: 'https://dictionary-website-silk.vercel.app/',
    tags: 'React, Tailwind CSS, TypeScript, Node.js, Vercel, Motion'
  },
  {
    title: 'Typing Master',
    description: 'Modern, feature-rich typing test application. Real-time typing speed and accuracy tracking with customizable settings.',
    github: 'https://github.com/codewithdhruba01/TypeMaster',
    demo: 'https://type-master-iota-three.vercel.app/',
    tags: 'React, Tailwind CSS, TypeScript, Motion, Node.js, Vercel'
  },
  {
    title: 'IP Address Tracker',
    description: 'A beautiful, modern web application for tracking and locating IP addresses in real-time with an interactive map interface.',
    github: 'https://github.com/codewithdhruba01/IP-AddressTracker',
    demo: 'https://ip-tracker-cyan-nu.vercel.app/',
    tags: 'React, Tailwind CSS, TypeScript, Node.js, Vercel'
  },
  {
    title: 'ColorKit WebApp',
    description: 'Extract colors from images, generate palettes, analyze contrast ratios, and explore color theory with an elegant interface.',
    github: 'https://github.com/codewithdhruba01/ColorPicker',
    demo: 'https://colorskit.vercel.app/',
    tags: 'Next.js, TypeScript, Tailwind CSS, Motion, Shadcn, Vercel, Node.js'
  },
  {
    title: 'EmojiHub WebApp',
    description: 'Emoji search-and-copy engine featuring smooth micro-animations, intuitive search filters, and copy clipboard hooks.',
    github: 'https://github.com/codewithdhruba01/EmojiHub',
    demo: 'https://emojihub.vercel.app/',
    tags: 'React, Tailwind CSS, TypeScript, Motion, Node.js, Vercel'
  },
  {
    title: 'FlipClock - Aesthetic Clock',
    description: 'A modern, minimal digital clock with an elegant flip animation designed to enhance focus, relaxation, and mindfulness.',
    github: 'https://github.com/codewithdhruba01/FlipClock',
    demo: 'https://flip-clocks.vercel.app/',
    tags: 'Next.js, Tailwind CSS, TypeScript, REST API, Motion, Shadcn, Vercel'
  },
  {
    title: 'ComfortPG-Website',
    description: 'A modern, responsive Paying Guest accommodation reservation and booking portal website.',
    github: 'https://github.com/codewithdhruba01/ComfortPG_Website',
    demo: 'https://comfort-pg.vercel.app/',
    tags: 'React, Tailwind CSS, Node.js, Motion, TypeScript, Vercel'
  },
  {
    title: 'Face Recognition Real-Time',
    description: 'Real-time Attendance system with face detection and recognition using OpenCV, cvzone, and NumPy in Python.',
    github: 'https://github.com/codewithdhruba01/FaceRecognitionRealTime',
    demo: null,
    tags: 'Python, OpenCV, cvzone, NumPy, AI/ML'
  },
  {
    title: 'Skillber CLI Logger',
    description: 'A modular and customizable Node.js CLI tool built with TypeScript to log skill progression records.',
    github: 'https://github.com/codewithdhruba01/Skillber',
    demo: null,
    tags: 'TypeScript, Node.js, CLI, Tooling'
  }
];

const blogs = [
  {
    title: "The Unspoken Reality of Tier 3 Colleges: A Student's Perspective",
    slug: "the-unspoken-reality-of-tier-3-colleges",
    date: "June 23, 2026",
    category: "College Life",
    readTime: "6 min read",
    summary: "A first-hand perspective on the environment, copy-paste project culture, and degree illusions in Tier 3 colleges, and what successful students do differently to build their own careers."
  },
  {
    title: "How I Built a RAG-based AI Chatbot from My Personal Data",
    slug: "rag-ai-chatbot",
    date: "March 07, 2026",
    category: "AI/ML",
    readTime: "8 min read",
    summary: "A detailed walkthrough of building a Retrieval-Augmented Generation (RAG) chatbot using personal data, exploring vector databases, embeddings, and LLM integrations."
  },
  {
    title: "Essential Tools & Components for Your Next.js/React Projects",
    slug: "essential-tools-for-nextjs-and-react",
    date: "February 11, 2026",
    category: "Web Development",
    readTime: "7 min read",
    summary: "A curated list of critical libraries, utility packages, and component frameworks to optimize workflow and developer experience in React and Next.js projects."
  },
  {
    title: "How NextAuth.js Works",
    slug: "how-nextauth-works",
    date: "January 31, 2026",
    category: "Authentication",
    readTime: "5 min read",
    summary: "Demystifying authentication flow in Next.js applications using NextAuth.js, including providers, session strategies, and secure API routes."
  },
  {
    title: "Getting Started with React and TypeScript: A Complete Developer's Guide",
    slug: "getting-started-with-react-typescript",
    date: "March 15, 2025",
    category: "React",
    readTime: "8 min read",
    summary: "A comprehensive guide to typed components, hooks, props, and event handlers in React with TypeScript, designed for beginners and intermediate developers."
  },
  {
    title: "Building My portfolio Website from Scratch",
    slug: "building-my-first-website-with-react-and-tailwind",
    date: "December 29, 2025",
    category: "Portfolio",
    readTime: "6 min read",
    summary: "The design choices, tech stack selection, and implementation journey of building a modern high-fidelity developer portfolio using React and Tailwind CSS."
  },
  {
    title: "10 Chrome Keyboard Shortcuts to Boost Your Productivity",
    slug: "chrome-keyboard-shortcuts",
    date: "October 6, 2025",
    category: "Productivity",
    readTime: "4 min read",
    summary: "A quick list of the most useful keyboard shortcuts in Google Chrome to speed up navigation, tab management, and developer tools interaction."
  },
  {
    title: "Essential Linux Commands: A Comprehensive Guide (50 Commands with Examples)",
    slug: "essential-linux-commands",
    date: "Dec 8, 2025",
    category: "Linux",
    readTime: "10 min read",
    summary: "A practical reference guide listing 50 essential Linux terminal commands for file management, process viewing, networking, and system administration."
  },
  {
    title: "The Ultimate Guide to OpenWeather API: From Zero to Production in 2025",
    slug: "openweather-api-guide",
    date: "October 8, 2025",
    category: "API",
    readTime: "15 min read",
    summary: "A deep dive into integrating weather data, covering One Call 3.0, custom caching strategies, rate limiting, and enterprise patterns like circuit breakers."
  }
];

// Display Handlers
const showContactInfo = async () => {
  clearScreen();
  console.log(brandGradient(boxen(
    chalk.bold.white('                    CONTACT DETAILS\n\n') +
    `📧 ${chalk.cyan('Email')}    : ${chalk.white(contactInfo.email)}\n` +
    `📞 ${chalk.cyan('Phone')}    : ${chalk.white(contactInfo.phone)}\n` +
    `📍 ${chalk.cyan('Location')} : ${chalk.white(contactInfo.location)}\n\n` +
    `🌐 ${chalk.cyan('Website')}  : ${chalk.underline.white(contactInfo.website)}\n` +
    `🔗 ${chalk.cyan('GitHub')}   : ${chalk.underline.white(contactInfo.github)}\n` +
    `🔗 ${chalk.cyan('LinkedIn')} : ${chalk.underline.white(contactInfo.linkedin)}\n` +
    `🔗 ${chalk.cyan('X (Twtr)')} : ${chalk.underline.white(contactInfo.x)}\n` +
    `🔗 ${chalk.cyan('Instagram')}: ${chalk.underline.white(contactInfo.instagram)}`,
    { padding: 1, borderStyle: 'round', borderColor: '#00DC82', title: 'Contact Info' }
  )));

  const action = await inquirer.prompt([
    {
      type: 'list',
      name: 'subaction',
      message: 'Would you like to do anything?',
      choices: [
        { name: '  Send an Email', value: 'email' },
        { name: '  Open Website in Browser', value: 'website' },
        { name: '  Open LinkedIn in Browser', value: 'linkedin' },
        { name: '  Open GitHub Profile', value: 'github' },
        { name: '  Open Twitter (X)', value: 'x' },
        { name: '  Go Back to Main Menu', value: 'back' }
      ]
    }
  ]);

  if (action.subaction === 'email') {
    await open(`mailto:${contactInfo.email}`);
    console.log(chalk.green('✔ Opened default mail client!'));
    await pressEnterToContinue();
  } else if (action.subaction === 'website') {
    await open(contactInfo.website);
    console.log(chalk.green('✔ Opened Website in browser!'));
    await pressEnterToContinue();
  } else if (action.subaction === 'linkedin') {
    await open(contactInfo.linkedin);
    console.log(chalk.green('✔ Opened LinkedIn in browser!'));
    await pressEnterToContinue();
  } else if (action.subaction === 'github') {
    await open(contactInfo.github);
    console.log(chalk.green('✔ Opened GitHub in browser!'));
    await pressEnterToContinue();
  } else if (action.subaction === 'x') {
    await open(contactInfo.x);
    console.log(chalk.green('✔ Opened X in browser!'));
    await pressEnterToContinue();
  }
};

const showWorkExperience = async () => {
  clearScreen();
  let expText = '';
  experiences.forEach((exp, i) => {
    expText += chalk.bold.cyan(`💼 ${exp.role} @ ${exp.company}\n`);
    expText += chalk.yellow(`   ${exp.period} | ${exp.location}\n`);
    exp.bullets.forEach(bullet => {
      expText += chalk.gray(`   • ${bullet}\n`);
    });
    expText += chalk.dim.green(`   Technologies: ${exp.tech}\n`);
    if (i < experiences.length - 1) expText += chalk.dim('\n────────────────────────────────────────────────────────────\n\n');
  });

  console.log(boxen(expText, {
    padding: 1,
    borderStyle: 'round',
    borderColor: '#36E4DA',
    title: 'Work Experience',
    titleAlignment: 'center'
  }));

  await pressEnterToContinue();
};

const showProjects = async () => {
  while (true) {
    clearScreen();
    const projChoices = projects.map((p, idx) => ({
      name: `  ${idx + 1}. ${p.title} ${chalk.dim(`(${p.tags.split(',')[0]}...)`)}`,
      value: idx
    }));
    projChoices.push({ name: chalk.red('  <- Back to Main Menu'), value: -1 });

    const answer = await inquirer.prompt([
      {
        type: 'list',
        name: 'projIndex',
        message: chalk.bold('Select a project to explore details:'),
        choices: projChoices,
        pageSize: 14
      }
    ]);

    if (answer.projIndex === -1) {
      break;
    }

    const project = projects[answer.projIndex];
    clearScreen();

    console.log(boxen(
      `${chalk.bold.green(project.title)}\n\n` +
      `${chalk.white(project.description)}\n\n` +
      `🛠️  ${chalk.cyan('Tech Stack')}: ${chalk.yellow(project.tags)}\n\n` +
      `🔗 ${chalk.cyan('GitHub')}    : ${project.github ? chalk.underline.white(project.github) : chalk.gray('N/A')}\n` +
      `🔗 ${chalk.cyan('Live Demo')} : ${project.demo ? chalk.underline.white(project.demo) : chalk.gray('N/A')}`,
      { padding: 1, borderStyle: 'double', borderColor: '#0090FF', title: 'Project Details' }
    ));

    const subchoices = [];
    if (project.github) subchoices.push({ name: '  Open GitHub Repository', value: 'github' });
    if (project.demo) subchoices.push({ name: '  Open Live Demo Website', value: 'demo' });
    subchoices.push({ name: '  Back to Projects List', value: 'back' });

    const subaction = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Actions:',
        choices: subchoices
      }
    ]);

    if (subaction.action === 'github') {
      await open(project.github);
      console.log(chalk.green('✔ Opened repo in browser!'));
      await new Promise(r => setTimeout(r, 1000));
    } else if (subaction.action === 'demo') {
      await open(project.demo);
      console.log(chalk.green('✔ Opened demo in browser!'));
      await new Promise(r => setTimeout(r, 1000));
    }
  }
};

const showGitHubOverview = async () => {
  clearScreen();
  const spinner = ora(chalk.cyan('Connecting to GitHub API to fetch live stats...')).start();

  let liveData = null;
  let reposList = [];

  try {
    const userResponse = await fetch(`https://api.github.com/users/codewithdhruba01`, {
      headers: { 'User-Agent': 'Node-CLI-Portfolio' }
    });
    if (userResponse.ok) {
      liveData = await userResponse.json();
    }

    const reposResponse = await fetch(`https://api.github.com/users/codewithdhruba01/repos?per_page=100`, {
      headers: { 'User-Agent': 'Node-CLI-Portfolio' }
    });
    if (reposResponse.ok) {
      reposList = await reposResponse.json();
    }

    spinner.succeed(chalk.green('GitHub statistics loaded successfully!'));
  } catch (error) {
    spinner.fail(chalk.yellow('Network issue or API rate-limited. Displaying cached overview.'));
  }

  if (liveData) {
    const totalStars = reposList.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
    // Sort repos by stars or update time
    const topRepos = reposList
      .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
      .slice(0, 3);

    let topReposText = '';
    topRepos.forEach((repo, i) => {
      topReposText += `     ${i + 1}. ${chalk.bold.green(repo.name)} (⭐ ${repo.stargazers_count}) - ${chalk.dim(repo.language || 'HTML')}\n`;
      if (repo.description) topReposText += `        ${chalk.gray(repo.description.substring(0, 60))}...\n`;
    });

    console.log(boxen(
      ` ${chalk.bold.cyan(liveData.name || 'Dhrubaraj Pati')} (${chalk.gray('@' + liveData.login)})\n` +
      `  ${chalk.italic.white(liveData.bio || 'Frontend Developer')}\n\n` +
      ` ${chalk.bold('Stats Overview:')}\n` +
      `   • ${chalk.cyan('Public Repositories')} : ${chalk.bold.yellow(liveData.public_repos)}\n` +
      `   • ${chalk.cyan('Followers')}          : ${chalk.bold.yellow(liveData.followers)}\n` +
      `   • ${chalk.cyan('Following')}          : ${chalk.bold.yellow(liveData.following)}\n` +
      `   • ${chalk.cyan('Total Repos Stars')}  : ${chalk.bold.yellow(totalStars)}\n\n` +
      ` ${chalk.bold('Top Repositories:')}\n` +
      topReposText,
      { padding: 1, borderStyle: 'round', borderColor: '#00DC82', title: 'Live GitHub Overview' }
    ));
  } else {
    // Offline/Cached fallback
    console.log(boxen(
      ` ${chalk.bold.cyan('Dhrubaraj Pati')} (${chalk.gray('@codewithdhruba01')})\n` +
      ` ${chalk.italic.white('Frontend Developer | Specializing in building modern, visually appealing, and user-centric web apps.')}\n\n` +
      ` ${chalk.bold('Offline Overview:')}\n` +
      `   • ${chalk.cyan('Public Repositories')} : ${chalk.bold.yellow('40+')}\n` +
      `   • ${chalk.cyan('Followers')}          : ${chalk.bold.yellow('100+')}\n` +
      `   • ${chalk.cyan('Total Stars')}        : ${chalk.bold.yellow('30+')}\n\n` +
      ` ${chalk.bold('Featured Repositories:')}\n` +
      `     1. ${chalk.bold.green('GithubProtools')} (⭐ 12) - Next.js\n` +
      `        Advanced GitHub developer tools: followers tracker, README builder...\n` +
      `     2. ${chalk.bold.green('MultiCalc')} (⭐ 8) - React\n` +
      `        A comprehensive interactive multi-calculator suite.\n` +
      `     3. ${chalk.bold.green('ColorPicker')} (⭐ 6) - TypeScript\n` +
      `        Professional palette generation and accessibility evaluation tool.`,
      { padding: 1, borderStyle: 'round', borderColor: '#ffc107', title: 'GitHub Overview (Offline)' }
    ));
  }

  const action = await inquirer.prompt([
    {
      type: 'list',
      name: 'subaction',
      message: 'Actions:',
      choices: [
        { name: '  Open GitHub Profile in Browser', value: 'github' },
        { name: '  Go Back to Main Menu', value: 'back' }
      ]
    }
  ]);

  if (action.subaction === 'github') {
    await open(contactInfo.github);
    console.log(chalk.green('✔ Opened profile in browser!'));
    await pressEnterToContinue();
  }
};

const showBlogs = async () => {
  while (true) {
    clearScreen();
    const blogChoices = blogs.map((b, idx) => ({
      name: `  ${idx + 1}. ${b.title} ${chalk.dim(`[${b.category}]`)}`,
      value: idx
    }));
    blogChoices.push({ name: chalk.red('  <- Back to Main Menu'), value: -1 });

    const answer = await inquirer.prompt([
      {
        type: 'list',
        name: 'blogIndex',
        message: chalk.bold('Select a blog post to read summary:'),
        choices: blogChoices,
        pageSize: 12
      }
    ]);

    if (answer.blogIndex === -1) {
      break;
    }

    const blog = blogs[answer.blogIndex];
    clearScreen();

    console.log(boxen(
      `${chalk.bold.green(blog.title)}\n` +
      `${chalk.yellow(blog.date)} | ${chalk.cyan(blog.category)} | ${chalk.gray(blog.readTime)}\n\n` +
      `${chalk.white(blog.summary)}\n\n` +
      `🔗 ${chalk.cyan('Link')}: ${chalk.underline.white(`https://codewithdhruba.in/blog/${blog.slug}`)}`,
      { padding: 1, borderStyle: 'round', borderColor: '#36E4DA', title: 'Blog Post Summary' }
    ));

    const subaction = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Actions:',
        choices: [
          { name: '  Read Full Article on Website', value: 'read' },
          { name: '  Back to Blogs List', value: 'back' }
        ]
      }
    ]);

    if (subaction.action === 'read') {
      await open(`https://codewithdhruba.in/blog/${blog.slug}`);
      console.log(chalk.green('✔ Opened blog in browser!'));
      await new Promise(r => setTimeout(r, 1000));
    }
  }
};

const showTechStack = async () => {
  clearScreen();
  console.log(boxen(
    ` ${chalk.bold.cyan('Languages')}   : TypeScript, JavaScript, Python, PHP, Java, HTML5, CSS3\n\n` +
    ` ${chalk.bold.cyan('Frontend')}    : React, Next.js, Tailwind CSS, shadcn/ui, Motion, Three.js, Bootstrap\n\n` +
    ` ${chalk.bold.cyan('Backend & DB')}: Node.js, Bun, Express.js, FastAPI, MySQL, MongoDB\n\n` +
    ` ${chalk.bold.cyan('Tools & OS')}  : Git, Docker, Figma, AWS, Postman, VS Code, Linux, Vercel`,
    { padding: 1, borderStyle: 'round', borderColor: '#0090FF', title: 'Tech Stack', titleAlignment: 'left' }
  ));

  await pressEnterToContinue();
};

const showEducation = async () => {
  clearScreen();
  console.log(boxen(
    ` ${chalk.bold.cyan('Bachelors of Computer Application')}\n` +
    `   ${chalk.yellow('Swami Vivekananda University (2023 - 2027)')}\n\n` +
    `   Focus areas:\n` +
    `   • Modern Web Technologies & Frontend Architectures\n` +
    `   • Javascript, TypeScript, and React frameworks\n` +
    `   • Full Stack integration patterns & deployment systems\n\n` +
    `   Status: Active Student`,
    { padding: 1, borderStyle: 'round', borderColor: '#00DC82', title: 'Education' }
  ));

  await pressEnterToContinue();
};

// Dispatch action
const handleAction = async (action) => {
  switch (action) {
    case 'contact':
      await showContactInfo();
      break;
    case 'experience':
      await showWorkExperience();
      break;
    case 'projects':
      await showProjects();
      break;
    case 'github':
      await showGitHubOverview();
      break;
    case 'blogs':
      await showBlogs();
      break;
    case 'tech':
      await showTechStack();
      break;
    case 'education':
      await showEducation();
      break;
  }
};

// Main Loop
async function main() {
  // Setup inquirer theme
  const inquirerTheme = {
    icon: {
      pointer: chalk.cyan('>'),
    }
  };

  while (true) {
    clearScreen();
    showWelcomeBanner();

    const answer = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: chalk.bold('What would you like to explore?'),
        choices: [
          { name: chalk.cyan('> ') + 'Contact Info', value: 'contact' },
          { name: chalk.cyan('> ') + 'Work Experience', value: 'experience' },
          { name: chalk.cyan('> ') + 'Featured Projects', value: 'projects' },
          { name: chalk.cyan('> ') + 'GitHub Overview (Live)', value: 'github' },
          { name: chalk.cyan('> ') + 'Latest Blogs', value: 'blogs' },
          { name: chalk.cyan('> ') + 'Tech Stack', value: 'tech' },
          { name: chalk.cyan('> ') + 'Education', value: 'education' },
          { name: chalk.red('> ') + chalk.red('Exit'), value: 'exit' }
        ],
        prefix: chalk.cyan('?'),
        theme: inquirerTheme
      }
    ]);

    if (answer.action === 'exit') {
      clearScreen();
      console.log('\n' + brandGradient('Thanks for visiting my CLI Profile! Have an awesome day! 🚀\n'));
      process.exit(0);
    }

    await handleAction(answer.action);
  }
}

// Start CLI
main().catch(err => {
  console.error(chalk.red('An error occurred in the CLI execution:'), err);
});
