# Progress

Read this first to continue the project on another computer or in a new Claude session.

## Current step

**Step 3, part 2:** style the home page with Tailwind, and add `Link` and the `ArrowRight` icon. The code is in Step 3 of [BUILD_GUIDE.md](BUILD_GUIDE.md). It uses `lesson.level`, which our data doesn't have yet, so leave out that line for now.

After saving:

1. Change `justify-between` to `justify-center`, see what moves, then change it back.
2. Click a card and note the web address. A 404 page is expected until Step 4.

## Done

- [x] Step 1: ran the site, wrote the first component, learned that a component returns one outer tag
- [x] Step 2, part 1: `src/data/lessons.ts` with the `Lesson` type and two lessons
- [x] Step 3, part 1: home page lists the lessons with `map` and `key`

## To do

- [ ] Step 3, part 2: Tailwind styling and links (current)
- [ ] Step 2, part 2: add `level`, `explanation`, `docsUrl`, `dartCode` and `getLesson` to `lessons.ts`. Step 4 needs these.
- [ ] Step 4: lesson page at `src/app/lessons/[slug]/page.tsx`
- [ ] Step 5: live Flutter editor (DartPad)
- [ ] Step 6: animated constraints diagram (GSAP)
- [ ] Step 7: both panes on the lesson page
- [ ] Step 8: build the lifecycle diagram alone

## How to teach (for Claude)

- The learner is new to JavaScript and is studying Next.js and Flutter together.
- Give one small step at a time, then wait for a reply. Check the real files before moving on.
- The learner types the code. Don't write the lesson code into the project unless asked.
- Explain what each new piece of code means and why it is there, in simple words, and compare it to Flutter/Dart.
- End each step with something to try and a question.
- After each finished step, update this file. Remind the learner to commit and push.
- Topics and design are in [FLUTTER_VISUALIZER_SPEC.md](FLUTTER_VISUALIZER_SPEC.md).

## Set up on another computer

Install Git and Node.js (this project was made with Node 24), then run:

```text
git clone https://github.com/DhruvShetty4474/FlutterWEB.git
cd FlutterWEB
npm install
npm run dev
```

Open the address shown in the terminal. File paths in the build guide are from the first computer, so use the `FlutterWEB` folder instead.

Before you start working: `git pull`. When you stop: `git add -A`, `git commit -m "what I did"`, `git push`.
