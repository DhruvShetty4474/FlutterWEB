# Build Guide: learn Next.js and Flutter by building this site

You will build a website that teaches Flutter. While you build it you learn JavaScript, React and Next.js.
You don't need to know JavaScript first.

**What you are making:** a page per Flutter topic, with two panes. On the left, an animated diagram shows the idea. On the right, a real Flutter editor lets you run the code.

**How to use this guide**

1. Do one step at a time. Type the code yourself instead of pasting it. Typing makes you notice things.
2. After each code block, read "What this means".
3. Do the "Try it" change. Breaking code on purpose is the fastest way to learn.
4. Don't move on until the "You should see" line is true.

The full list of topics and design decisions is in [FLUTTER_VISUALIZER_SPEC.md](FLUTTER_VISUALIZER_SPEC.md).

| Step | You build | You learn |
|---|---|---|
| 0 | Nothing yet | What each tool is for |
| 1 | Run the site | Terminal, components, JSX |
| 2 | Lesson data | Variables, objects, arrays, types |
| 3 | Home page | Imports, `map`, links |
| 4 | Lesson page | URLs, functions, `async`/`await` |
| 5 | Live Flutter editor | State, events, effects |
| 6 | Animated diagram | Refs, GSAP, Flutter constraints |
| 7 | Both panes together | Composition, layout |
| 8 | Your own diagram | Doing it without me |

---

## Step 0: The big picture

### What each tool does

| Tool | Plain meaning |
|---|---|
| **JavaScript (JS)** | The language browsers run. |
| **TypeScript (TS)** | JavaScript plus types, so mistakes show up in your editor. Dart has types too. |
| **React** | A library for building screens from small pieces called components. |
| **Next.js** | A framework around React. It adds pages, URLs and a server. |
| **Tailwind CSS** | Styling with short class names, such as `p-4` for padding. |
| **GSAP** | An animation library. It changes numbers smoothly over time. |
| **lucide-react** | A set of icons. |
| **DartPad** | The official online Flutter editor. We put it inside our page. |

### React and Flutter are cousins

Both describe the screen as a tree of small pieces. Learn an idea once and you can use it in both.

| Idea | Flutter | React |
|---|---|---|
| A piece of UI | Widget | Component |
| Input to that piece | Constructor parameters | Props |
| Memory that changes the screen | `State` and `setState()` | `useState()` |
| Start something after appearing | `initState()` | `useEffect()` |
| Clean up when removed | `dispose()` | The function returned by `useEffect()` |
| Identity in a list | `Key` | `key` |
| Horizontal layout | `Row` | `flex` |
| Vertical layout | `Column` | `flex flex-col` |

These are close matches, not exact copies. They are good enough to start with.

### JavaScript and Dart side by side

| Meaning | JavaScript / TypeScript | Dart |
|---|---|---|
| Value you won't reassign | `const age = 20;` | `final age = 20;` |
| Value you will reassign | `let count = 0;` | `var count = 0;` |
| Text with a value inside | `` `Hi ${name}` `` | `'Hi ${name}'` |
| Short function | `(x) => x * 2` | `(x) => x * 2` |
| List | `[1, 2, 3]` | `[1, 2, 3]` |
| Are they equal? | `a === b` | `a == b` |
| Nothing here | `null` or `undefined` | `null` |

Watch out: JS `const` is like Dart `final`, not Dart `const`. In JS, use `===` (three equals signs). The two-sign version converts types first and gives surprising answers.

### The folders

```text
Flutter/
  src/app/           pages; folder names become URLs
    layout.tsx       the frame around every page
    page.tsx         the home page, at "/"
    globals.css      styles for the whole site
  src/components/    pieces you reuse (you create this)
  src/data/          lesson content (you create this)
  public/            images and other files
  package.json       project name, commands, libraries
  node_modules/      downloaded libraries; never edit
```

A `.ts` file holds TypeScript. A `.tsx` file holds TypeScript plus HTML-like tags.

The project was created with these commands, and the folder was then renamed to `Flutter`. They are already done, so don't run them again:

```text
npx create-next-app@latest flutter-visualizer --ts --tailwind --eslint --app --src-dir
npm install gsap @gsap/react lucide-react
```

`npx` runs a tool without installing it permanently. `npm install` downloads libraries and records them in `package.json`. It is like `flutter pub add`, and `package.json` is like `pubspec.yaml`.

---

## Step 1: Run the site

Open a terminal in the `Flutter` folder (`F:\Current Projects\Debugging\Flutter\Flutter`) and run:

```text
npm run dev
```

Open http://localhost:3000. `localhost` means "this computer". Keep the terminal open while you work, and press `Ctrl+C` in it to stop.

Now open `src/app/page.tsx`, delete everything, and type:

```tsx
export default function Home() {
  return <h1>My Flutter Visualizer</h1>;
}
```

**You should see** your heading soon after saving. This is like Flutter's hot reload.

**What this means**

- `function Home()` makes a function: a named set of instructions.
- `return` gives back a result. Here, the result is what to draw.
- `<h1>` is the biggest heading. These tags inside JavaScript are called **JSX**.
- `export default` lets other files use this function. Next.js looks for it in every `page.tsx`.

In Flutter you would write a `StatelessWidget` whose `build()` returns `Text('My Flutter Visualizer')`. It is the same idea.

**Try it:** put `<p>Hello</p>` right after the `<h1>`. You get an error, because a component must return one outer tag. Wrap both in `<div>...</div>` to fix it.

---

## Step 2: Store the lessons as data

**Why:** we could write a separate page for every topic, but we would repeat the same layout many times. Instead we write one page design and feed it different data.

Create the folder `src/data`, then the file `src/data/lessons.ts`:

```ts
// src/data/lessons.ts
export type Lesson = {
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  explanation: string[];
  docsUrl: string;
  dartCode: string;
};

export const lessons: Lesson[] = [
  {
    slug: "box-constraints",
    title: "BoxConstraints",
    level: "Beginner",
    summary: "How a parent widget limits the size of its child.",
    explanation: [
      "A parent gives its child limits: a minimum and maximum width and height.",
      "The child picks its own size, but it must stay inside those limits.",
      "The parent then decides where to put the child.",
    ],
    docsUrl: "https://docs.flutter.dev/ui/layout/constraints",
    dartCode: `import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: Demo()));

class Demo extends StatelessWidget {
  const Demo({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: ConstrainedBox(
          // The limit: at most 200 wide.
          constraints: const BoxConstraints(maxWidth: 200),
          // The wish: 500 wide. The limit wins, so it becomes 200.
          child: Container(width: 500, height: 100, color: Colors.teal),
        ),
      ),
    );
  }
}
`,
  },
  {
    slug: "stateful-lifecycle",
    title: "StatefulWidget lifecycle",
    level: "Beginner",
    summary: "What happens from the birth of a State object to its removal.",
    explanation: [
      "initState runs once, when the State object is created. Set things up here.",
      "build runs whenever Flutter needs a fresh description of the screen.",
      "setState says: my data changed, please build again.",
      "dispose runs once, at the end. Clean up here.",
    ],
    docsUrl: "https://api.flutter.dev/flutter/widgets/State-class.html",
    dartCode: `import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: Counter()));

class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  void initState() {
    super.initState();
    debugPrint('initState: runs once');
  }

  @override
  void dispose() {
    debugPrint('dispose: clean up');
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    debugPrint('build: count is $count');
    return Scaffold(
      body: Center(child: Text('Count: $count')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => count++),
        child: const Icon(Icons.add),
      ),
    );
  }
}
`,
  },
];

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}
```

**What this means**

- `{ title: "..." }` is an **object**: named values grouped together. It is a bit like a Dart class that only holds data.
- `[ ... ]` is an **array**, which Dart calls a `List`. So `lessons` is a list of objects.
- `type Lesson` describes the shape every lesson must have. Forget `title` and your editor underlines the mistake.
- `string[]` means "an array of text".
- `"Beginner" | "Intermediate" | "Advanced"` means "only one of these three words". Dart would use an `enum`.
- A **slug** is the part of a web address that names a page, such as `box-constraints`.
- Backticks (`` ` ``) hold text that spans many lines.
- `find` checks each lesson and returns the first match. If there is none, it returns `undefined`.

**A trap:** inside backticks, JavaScript treats `${...}` as its own code. Dart's `$count` is safe, but Dart's `${user.name}` must be written `\${user.name}` in this file.

**Flutter idea to remember:** *Constraints go down. Sizes go up. Parent sets position.* Most Flutter layout puzzles come back to this sentence.

**Try it:** change a `level` to `"Easy"` and read the error your editor shows. Then undo it.

---

## Step 3: List the lessons on the home page

Replace `src/app/page.tsx`:

```tsx
// src/app/page.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { lessons } from "@/data/lessons";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl p-8">
      <h1 className="text-4xl font-bold">Flutter Visualizer</h1>
      <p className="mt-2 text-zinc-500">See how Flutter works, then run it.</p>

      <ul className="mt-8 space-y-4">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link
              href={`/lessons/${lesson.slug}`}
              className="flex items-center justify-between rounded-xl border border-zinc-500/30 p-5 hover:border-sky-500"
            >
              <div>
                <p className="text-sm text-sky-600">{lesson.level}</p>
                <h2 className="text-xl font-semibold">{lesson.title}</h2>
                <p className="text-zinc-500">{lesson.summary}</p>
              </div>
              <ArrowRight aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

**You should see** two lesson cards. Clicking one shows a 404 page, because we haven't built it yet.

**What this means**

- `import` brings in code from another file. `@/` is a shortcut for the `src` folder.
- Curly braces `{ }` inside JSX mean "run this JavaScript and show the result".
- `lessons.map(...)` turns each lesson into a card. Flutter does the same with `lessons.map((l) => Card(...)).toList()`.
- `key` gives each list item a stable name, so React knows which is which when the list changes. Flutter's `Key` exists for the same reason, and it is a later lesson on this site.
- `<Link>` changes page without reloading the whole site. It is like `Navigator.push`.
- `className` adds styles. The word `class` already means something else in JavaScript.

**Reading Tailwind classes**

| Class | Meaning | Flutter cousin |
|---|---|---|
| `p-8` | Padding on all sides | `Padding` |
| `mt-8` | Space above | `SizedBox(height: ...)` |
| `flex items-center` | Side by side, centred vertically | `Row` |
| `justify-between` | Push items to the two ends | `MainAxisAlignment.spaceBetween` |
| `rounded-xl border` | Round corners and a line around | `BoxDecoration` |
| `hover:...` | Only while the mouse is over it | `MouseRegion` |

**Try it:** change `justify-between` to `justify-center` and watch the arrow move.

---

## Step 4: One page for every lesson

Create this folder path, including the square brackets: `src/app/lessons/[slug]`. Inside it, create `page.tsx`:

```tsx
// src/app/lessons/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson, lessons } from "@/data/lessons";

// Let this page wait for the address before it draws.
export const instant = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);

  if (!lesson) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-6xl p-8">
      <Link href="/" className="text-sky-600">
        All lessons
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{lesson.title}</h1>
      <ul className="mt-4 list-disc space-y-1 pl-5">
        {lesson.explanation.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <a
        href={lesson.docsUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-block text-sky-600 underline"
      >
        Read the official docs
      </a>
    </main>
  );
}
```

**You should see** the explanation when you click a card. An address such as `/lessons/banana` should show "not found".

**What this means**

- In Next.js, **folders are URLs**. `app/lessons/[slug]/page.tsx` handles `/lessons/anything`.
- The square brackets mean "this part changes". Next.js passes the real value in `params`.
- `params` is a **Promise**: a value that arrives later. Dart calls this a `Future`.
- `await` waits for it. A function that uses `await` must be marked `async`. Dart uses the same two words.
- `const { slug } = ...` pulls `slug` out of an object. This is called **destructuring**.
- `!lesson` means "there is no lesson".
- `generateStaticParams` lists the known lessons, so Next.js can prepare those pages before anyone visits.
- `instant = false` tells Next.js that this page may wait for its address. Without it, unknown addresses such as `/lessons/banana` log an error at `await params` during development.

**Try it:** add a third lesson to `lessons.ts`. A new page appears and you didn't write any page code. That is why we separated data from design.

---

## Step 5: Add the live Flutter editor

### First, server and browser

Next.js runs components in two places:

- A **Server Component** is the default. It produces HTML and can't react to clicks.
- A **Client Component** starts with `"use client"`. It also runs in the browser, so it can handle clicks, memory and animation.

Use the default, and add `"use client"` only when you need interaction. This keeps the site light.

Create the folder `src/components`, then `src/components/DartPad.tsx`:

```tsx
// src/components/DartPad.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

const DARTPAD = "https://dartpad.dev";

export function DartPad({ code }: { code: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      const dartPadWindow = frameRef.current?.contentWindow;

      // Ignore messages that did not come from our DartPad.
      if (!dartPadWindow || event.source !== dartPadWindow) return;
      if (event.origin !== DARTPAD) return;

      if (event.data?.type === "ready") {
        dartPadWindow.postMessage(
          { type: "sourceCode", sourceCode: code },
          DARTPAD,
        );
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [code]);

  if (!isOpen) {
    return (
      <div className="relative h-full overflow-hidden rounded-xl bg-zinc-900 text-zinc-100">
        <pre className="h-full overflow-auto p-4 text-sm">{code}</pre>
        <button
          onClick={() => setIsOpen(true)}
          className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-600"
        >
          <Play size={16} aria-hidden="true" />
          Open live editor
        </button>
      </div>
    );
  }

  return (
    <iframe
      ref={frameRef}
      src={`${DARTPAD}/?sample=flutter&embed=true&theme=dark`}
      title="Live Flutter editor"
      className="h-full w-full rounded-xl"
      allow="clipboard-read; clipboard-write"
    />
  );
}
```

You will see it on the page in Step 7.

**What this means**

- `useState(false)` gives the component memory. You get the current value (`isOpen`) and a function to change it (`setIsOpen`). Calling `setIsOpen(true)` makes React draw again, just as `setState()` does in Flutter.
- `onClick={() => setIsOpen(true)}` means "when clicked, run this". Flutter's version is `onPressed: () { ... }`.
- An `<iframe>` is a window that shows another website inside yours.
- `useRef` holds a direct handle to something on the page. Here it is the iframe.
- `useEffect` runs after the component appears. We use it to start listening for messages.
- The function we **return** from `useEffect` is the clean-up. It stops listening when the component goes away. Flutter does this in `dispose()`.
- `[code]` means "run this again if `code` changes".
- `?.` means "continue only if this exists". Dart has the same `?.`.

**How our site talks to DartPad**

```text
1. You click the button           -> the iframe loads DartPad
2. DartPad finishes loading       -> it sends us { type: "ready" }
3. We receive "ready"             -> we send it our Dart code
4. You press Run inside DartPad   -> your Flutter app appears
```

We check `event.origin` because any website can send messages. Only accept messages from senders you trust.

We wait for a click because DartPad is heavy. It loads an editor and a compiler, so loading it only when wanted keeps the page fast.

---

## Step 6: Animate the idea with GSAP

This diagram shows *constraints go down, sizes go up, parent sets position*.

Create `src/components/ConstraintsDiagram.tsx`:

```tsx
// src/components/ConstraintsDiagram.tsx
"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const steps = [
  {
    message: "Max width: 200",
    text: "1. Constraints go down. The parent tells the child its limits.",
  },
  {
    message: "My size: 200 x 100",
    text: "2. Sizes go up. The child wanted 500, but the limit is 200.",
  },
  {
    message: "",
    text: "3. The parent sets the position. Here it centres the child.",
  },
];

export function ConstraintsDiagram() {
  const [step, setStep] = useState(0);
  const diagramRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (step === 0) {
        gsap.fromTo(".message", { y: 0 }, { y: 100, duration: 1 });
      }
      if (step === 1) {
        gsap.fromTo(".message", { y: 100 }, { y: 0, duration: 1 });
      }
      if (step === 2) {
        gsap.fromTo(".child", { x: -80 }, { x: 0, duration: 1 });
      }
    },
    { dependencies: [step], scope: diagramRef, revertOnUpdate: true },
  );

  const current = steps[step];

  return (
    <div
      ref={diagramRef}
      className="flex h-full flex-col rounded-xl border border-zinc-500/30 p-5"
    >
      <div className="flex flex-1 flex-col items-center justify-between rounded-lg bg-sky-500/10 p-4">
        <p className="font-semibold">Parent: ConstrainedBox</p>

        <div className="h-36">
          {current.message && (
            <p className="message rounded-full bg-amber-300 px-4 py-1 text-black">
              {current.message}
            </p>
          )}
        </div>

        <div className="child flex h-24 w-48 items-center justify-center rounded-lg bg-teal-700 text-white">
          Child: Container
        </div>
      </div>

      <p className="mt-4 min-h-12" aria-live="polite">
        {current.text}
      </p>
      <button
        onClick={() => setStep((step + 1) % steps.length)}
        className="mt-2 self-start rounded-full bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-600"
      >
        {step === steps.length - 1 ? "Start again" : "Next step"}
      </button>
    </div>
  );
}
```

**What this means**

- `gsap.fromTo(target, start, end)` moves something from one set of values to another. `y` is down, `x` is right and `duration` is in seconds.
- `".message"` finds the element with the class name `message`. `scope` tells GSAP to search only inside this diagram.
- `dependencies: [step]` means "play again when `step` changes".
- `revertOnUpdate: true` undoes the old animation before starting the new one.
- `useGSAP` stops animations when the component leaves the page. In Flutter you call `controller.dispose()` for the same reason.
- `a && b` in JSX means "show `b` only if `a` has a value".
- `condition ? x : y` picks one of two values. Dart is identical.
- `%` gives the remainder of a division. `(2 + 1) % 3` is `0`, so the steps loop back to the start.

**The Flutter version of this animation:** an `AnimationController` produces numbers from 0 to 1, a `Tween` turns them into positions, and a widget redraws on each frame. GSAP does the same job here.

---

## Step 7: Put both panes on the page

Replace `src/app/lessons/[slug]/page.tsx`:

```tsx
// src/app/lessons/[slug]/page.tsx
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConstraintsDiagram } from "@/components/ConstraintsDiagram";
import { DartPad } from "@/components/DartPad";
import { getLesson, lessons } from "@/data/lessons";

// Which diagram belongs to which lesson.
const diagrams: Record<string, ComponentType | undefined> = {
  "box-constraints": ConstraintsDiagram,
};

// Let this page wait for the address before it draws.
export const instant = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);

  if (!lesson) {
    notFound();
  }

  const Diagram = diagrams[lesson.slug];

  return (
    <main className="mx-auto w-full max-w-6xl p-8">
      <Link href="/" className="text-sky-600">
        All lessons
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{lesson.title}</h1>
      <ul className="mt-4 list-disc space-y-1 pl-5">
        {lesson.explanation.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <a
        href={lesson.docsUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-block text-sky-600 underline"
      >
        Read the official docs
      </a>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section aria-label="Diagram" className="h-[560px]">
          {Diagram ? <Diagram /> : <p>Diagram coming soon.</p>}
        </section>
        <section aria-label="Live code" className="h-[560px]">
          <DartPad key={lesson.slug} code={lesson.dartCode} />
        </section>
      </div>
    </main>
  );
}
```

**You should see**, on the BoxConstraints page, the diagram beside the code. Press **Next step** three times. Then press **Open live editor**, wait for it to load, and press **Run**.

**What this means**

- `diagrams` is a lookup table from a slug to a component. Dart calls this a `Map`.
- `Diagram` starts with a capital letter because React treats lowercase tags as HTML and capitalised tags as components.
- `grid lg:grid-cols-2` means one column on small screens and two on large ones. Flutter would use `LayoutBuilder`.
- `key={lesson.slug}` tells React that a different lesson needs a fresh editor.

**Try it, in the Flutter editor:** change `maxWidth: 200` to `maxWidth: 80`, guess what will happen, then press Run. Next, remove the `Center` widget and see what changes. The docs page linked in the lesson explains why.

Finally, set your site's name. In `src/app/layout.tsx`, find `metadata` and change it to:

```tsx
export const metadata: Metadata = {
  title: "Flutter Visualizer",
  description: "Learn how Flutter works with diagrams and live code",
};
```

---

## Step 8: Your turn

The lifecycle lesson still says "Diagram coming soon". Build `LifecycleDiagram.tsx` yourself.

1. Copy `ConstraintsDiagram.tsx` and rename the function to `LifecycleDiagram`.
2. Change `steps` to: `createState`, `initState`, `build`, `setState`, `build again`, `dispose`.
3. Draw one box per step with `steps.map(...)`. Remember `key`.
4. Animate the active box with `gsap.fromTo(...)`. Try `scale: 0.8` to `scale: 1`.
5. Import it in the lesson page and add it to `diagrams`.

**Check yourself** by answering these aloud:

- Why does `ConstraintsDiagram` need `"use client"` when the home page doesn't?
- What would happen if `useEffect` had no clean-up?
- A child wants to be 500 wide and its parent allows 200. Who wins, and why?
- What is the difference between `useState` in React and `setState` in Flutter?

Then choose the next topic from the [spec](FLUTTER_VISUALIZER_SPEC.md). It lists them in learning order.

---

## When something breaks

Read the first line of the error. It usually names the file and line.

| Problem | Likely cause |
|---|---|
| `Module not found` | A wrong file name or folder. Capital letters matter. |
| `useState` only works in a Client Component | `"use client"` is missing at the top of the file. |
| `Each child in a list should have a unique "key" prop` | You used `map` without a `key`. |
| `localhost` refuses to connect | `npm run dev` isn't running. |
| The editor shows the wrong code | Reload the page and check that `code` is passed to `DartPad`. |
| Port 3000 is in use | Next.js picks another port. Use the address in the terminal. |

Before you call a step finished, run these:

```text
npm run lint
npm run build
```

`lint` looks for common mistakes. `build` makes the final version and checks your types.

## Where to read more

- JavaScript basics: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting
- TypeScript types: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- React, very beginner friendly: https://react.dev/learn
- Next.js server and client components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Tailwind CSS: https://tailwindcss.com/docs/styling-with-utility-classes
- GSAP with React: https://gsap.com/resources/React/
- Flutter learning pathway: https://docs.flutter.dev/learn/pathway
- Dart language: https://dart.dev/language
