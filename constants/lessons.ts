
import { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'The Basic Tween (gsap.to)',
    difficulty: 'Beginner',
    description: 'The most basic GSAP method is gsap.to(). It animates an object from its current state to the state you define.',
    task: 'Animate the blue square 300 pixels to the right (x: 300) over a duration of 2 seconds.',
    initialHtml: '<div class="box"></div>',
    initialCss: '.box { width: 100px; height: 100px; background: #3b82f6; border-radius: 8px; }',
    initialJs: '// Use gsap.to(".box", { ... });\n',
    solutionKeywords: ['gsap.to', 'x:', 'duration:']
  },
  {
    id: '2',
    title: 'Animating From (gsap.from)',
    difficulty: 'Beginner',
    description: 'Sometimes you want to animate an object FROM a certain state to its default state. This is perfect for entrance animations.',
    task: 'Make the green circle fade in (opacity: 0) and scale up from 0 (scale: 0) over 1.5 seconds.',
    initialHtml: '<div class="circle"></div>',
    initialCss: '.circle { width: 100px; height: 100px; background: #22c55e; border-radius: 50%; margin: 50px auto; }',
    initialJs: '// Use gsap.from(".circle", { ... });\n',
    solutionKeywords: ['gsap.from', 'opacity:', 'scale:']
  },
  {
    id: '3',
    title: 'Staggers',
    difficulty: 'Beginner',
    description: 'Animating a group of items one by one is easy with the "stagger" property. It adds a delay between the start of each animation.',
    task: 'Animate all the boxes upwards (y: -50) and make them rotate 360 degrees. Add a stagger of 0.2 seconds between each box.',
    initialHtml: '<div class="container">\n  <div class="box"></div>\n  <div class="box"></div>\n  <div class="box"></div>\n  <div class="box"></div>\n</div>',
    initialCss: '.container { display: flex; gap: 10px; padding: 20px; }\n.box { width: 60px; height: 60px; background: #ec4899; border-radius: 4px; }',
    initialJs: '// Use gsap.to(".box", { ... stagger: 0.2 });\n',
    solutionKeywords: ['stagger:', 'y:', 'rotation:']
  },
  {
    id: '4',
    title: 'Timelines (Sequencing)',
    difficulty: 'Intermediate',
    description: 'Timelines allow you to chain animations together. Instead of managing delays, you just add them to the timeline in order.',
    task: 'Create a timeline. First, move the square right 200px. Second, turn it red. Third, scale it to 2x.',
    initialHtml: '<div class="square"></div>',
    initialCss: '.square { width: 80px; height: 80px; background: #8b5cf6; border-radius: 8px; }',
    initialJs: 'const tl = gsap.timeline();\n// Add steps to tl using tl.to(...)\n',
    solutionKeywords: ['gsap.timeline', 'tl.to']
  },
  {
    id: '5',
    title: 'ScrollTrigger Basics',
    difficulty: 'Advanced',
    description: 'ScrollTrigger lets you trigger GSAP animations based on scroll position. This is the secret to modern parallax sites.',
    task: 'Create a ScrollTrigger that makes the element rotate 360 degrees as it enters the viewport. Use "scrub: true" to link the animation directly to the scrollbar.',
    initialHtml: '<div style="height: 100vh; display: flex; align-items: center; justify-content: center;">Scroll Down...</div>\n<div class="trigger-box">I Animate on Scroll</div>\n<div style="height: 100vh;"></div>',
    initialCss: '.trigger-box { width: 200px; height: 200px; background: #f59e0b; display: flex; align-items: center; justify-content: center; color: white; margin: 0 auto; font-weight: bold; }',
    initialJs: 'gsap.registerPlugin(ScrollTrigger);\n\ngsap.to(".trigger-box", {\n  scrollTrigger: {\n    trigger: ".trigger-box",\n    start: "top center",\n    scrub: true\n  },\n  // Your animation properties here\n});',
    solutionKeywords: ['scrollTrigger', 'scrub:']
  }
];
