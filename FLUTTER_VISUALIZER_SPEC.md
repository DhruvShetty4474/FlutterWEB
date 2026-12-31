# Flutter Visualizer: Specification

An interactive site that teaches how Flutter works, from first widgets to engine internals. This file says **what** we are building. [BUILD_GUIDE.md](BUILD_GUIDE.md) teaches **how**, step by step.

Links and platform facts were checked on 31 December 2026.

## 1. Goals

- Every topic can be **seen** (animated diagram) and **run** (live Flutter code).
- Explanations use plain words first and the technical term second.
- Every topic links to the official documentation.
- The site's own code stays simple enough to study.

**Not in the first version:** accounts, saved progress, a database, or our own Dart compiler.

## 2. Technology

| Part | Choice | Why |
|---|---|---|
| Site | Next.js App Router, TypeScript | One route file can serve every lesson |
| Styling | Tailwind CSS | Styles sit beside the markup |
| Diagrams | GSAP with `@gsap/react` | Step-by-step timelines and automatic clean-up in React |
| Icons | lucide-react | Consistent icons |
| Live code | DartPad in an iframe | Official, editable, no server of ours |
| Custom demos | Flutter Web builds in an iframe | For demos that must talk to our diagrams |

## 3. Dual-pane architecture

```text
+--------------------------------------------------------------+
| Title, short explanation, official docs link                 |
+------------------------------+-------------------------------+
| LEFT: "See it"               | RIGHT: "Run it"               |
| GSAP diagram                 | DartPad or Flutter Web        |
| Next step / Start again      | Edit, Run, Console            |
+------------------------------+-------------------------------+
```

The panes sit side by side on wide screens and stack on narrow ones, diagram first.

### Which code runs where

| Piece | Type | Reason |
|---|---|---|
| `app/page.tsx`, `app/lessons/[slug]/page.tsx` | Server Component | Only displays content |
| `components/*Diagram.tsx` | Client Component | Needs clicks and animation |
| `components/DartPad.tsx` | Client Component | Needs clicks and browser messages |

`src/data/lessons.ts` holds the text and code for each lesson. A lookup table in the lesson page maps each slug to its diagram.

### Left pane rules

- Each diagram is a list of steps plus one current step number.
- Animate with `useGSAP`, using `scope` and `dependencies: [step]`.
- Prefer moving (`x`, `y`), scaling and fading. They are cheap for the browser to draw.
- Each step also has a sentence of text, so no meaning depends on motion or colour alone.
- Before launch, respect the "reduce motion" system setting with `gsap.matchMedia()`.

### Right pane, option A: DartPad (default)

Embed URL: `https://dartpad.dev/?sample=flutter&embed=true&theme=dark`

1. The learner clicks "Open live editor", and only then does the iframe load.
2. DartPad sends `{ type: "ready" }` to our page.
3. We check the sender, then reply with `{ type: "sourceCode", sourceCode: "..." }`.
4. The learner presses Run.

Things to know:

- The older `embed-flutter.html` style of page is no longer supported, and `run=true` is ignored. Many tutorials still show them.
- DartPad is heavy, so use one per page. It runs at most two embeds at once.
- DartPad calls this message exchange "legacy" in its source, and the embedding guide doesn't describe it. If it stops working, store the code in GitHub Gists and load it with `gist=<id>`, which is documented.

Reference: https://github.com/dart-lang/dart-pad/blob/main/doc/embedding-guide.md

### Right pane, option B: our own Flutter Web build (later)

Use this only when a demo must drive the diagram, for example to highlight a box when a real `initState` runs.

1. Keep the Flutter app in its own folder, such as `flutter_demos/`.
2. Build it with `flutter build web --base-href /flutter-demos/`.
3. Copy `build/web` to `public/flutter-demos/` and show it in an iframe.
4. Exchange small messages such as `{ type: "lifecycle", event: "initState" }`.

References: https://docs.flutter.dev/platform-integration/web/embedding-flutter-web and https://docs.flutter.dev/platform-integration/web/building

### What can't run in the browser

| Topic | Limit | What we do |
|---|---|---|
| Isolates | Dart on the web has no isolates. `compute()` runs on the main thread there. | Teach with the diagram, and give code to run locally with `dart run` |
| Impeller | Flutter Web doesn't use it | Teach with the diagram, and observe it on a phone or emulator |

## 4. Curriculum

Follow the levels in order. Each topic lists the idea, the diagram, the live task, a common mistake and the references.

### Level 1: Beginner

#### 1.1 Everything is a widget
- **Idea:** a widget is a description of part of the screen. Widgets contain other widgets and form a tree.
- **Diagram:** a phone screen separates into nested, labelled boxes.
- **Live task:** wrap a `Text` in `Padding`, then in `Center`.
- **Common mistake:** thinking a widget is the thing on screen. It is only the description.
- **References:** https://docs.flutter.dev/ui · https://api.flutter.dev/flutter/widgets/StatelessWidget-class.html

#### 1.2 BoxConstraints
- **Idea:** constraints go down, sizes go up, parent sets position. *Tight* constraints allow one size; *loose* ones allow anything from zero to a maximum.
- **Diagram:** a limit travels down, a size travels up, then the child moves into place.
- **Live task:** change `maxWidth`, then remove `Center` and explain the result.
- **Common mistake:** expecting `width: 500` always to give 500. The parent's limits win.
- **References:** https://docs.flutter.dev/ui/layout/constraints · https://api.flutter.dev/flutter/rendering/BoxConstraints-class.html · https://api.flutter.dev/flutter/widgets/LayoutBuilder-class.html

#### 1.3 Row and Column
- **Idea:** both place children along a *main axis* and align them on a *cross axis*. Fixed children are measured first, then `Expanded` children share what is left.
- **Diagram:** fixed boxes take their space, then flexible boxes stretch into the rest.
- **Live task:** cause an overflow with a long text, then fix it with `Expanded`.
- **Common mistake:** using `Expanded` inside a `Column` that has unlimited height, such as one in a scroll view.
- **References:** https://docs.flutter.dev/ui/layout · https://docs.flutter.dev/ui/layout/tutorial · https://api.flutter.dev/flutter/widgets/Row-class.html · https://api.flutter.dev/flutter/widgets/Column-class.html · https://api.flutter.dev/flutter/widgets/Expanded-class.html · https://api.flutter.dev/flutter/widgets/Flex-class.html

#### 1.4 StatefulWidget lifecycle
- **Idea:** the widget is replaced often, while its `State` object stays. Main path: `createState`, `initState`, `didChangeDependencies`, `build`, then `setState` or `didUpdateWidget` leading to `build` again, and finally `deactivate` and `dispose`.
- **Diagram:** a token moves along the path, and `setState` loops back to `build`.
- **Live task:** press the button and match the console output to the diagram.
- **Common mistake:** calling `setState` after `dispose`, or doing slow work in `build`.
- **References:** https://docs.flutter.dev/ui/interactivity · https://api.flutter.dev/flutter/widgets/StatefulWidget-class.html · https://api.flutter.dev/flutter/widgets/State-class.html · https://api.flutter.dev/flutter/widgets/State/initState.html · https://api.flutter.dev/flutter/widgets/State/didUpdateWidget.html · https://api.flutter.dev/flutter/widgets/State/setState.html · https://api.flutter.dev/flutter/widgets/State/dispose.html

### Level 2: Intermediate

#### 2.1 Sharing state
- **Idea:** keep state in the closest shared parent. `InheritedWidget` lets widgets far below read it and rebuild when it changes.
- **Diagram:** data passes through every level, compared with a direct line to the widget that needs it.
- **Live task:** move a counter up so that two widgets share it.
- **Common mistake:** making all state global.
- **References:** https://docs.flutter.dev/data-and-backend/state-mgmt/intro · https://docs.flutter.dev/data-and-backend/state-mgmt/ephemeral-vs-app · https://docs.flutter.dev/data-and-backend/state-mgmt/simple · https://api.flutter.dev/flutter/widgets/InheritedWidget-class.html

#### 2.2 Implicit animations
- **Idea:** give a widget a new value and it animates there for you.
- **Diagram:** old and new values with the in-between frames shown.
- **Live task:** change the size and colour of an `AnimatedContainer`.
- **Common mistake:** changing the value without `setState`.
- **References:** https://docs.flutter.dev/ui/animations/implicit-animations · https://api.flutter.dev/flutter/widgets/AnimatedContainer-class.html

#### 2.3 Futures and async/await
- **Idea:** a `Future` is a value that arrives later. `await` pauses that function, not the whole app.
- **Diagram:** a function steps aside while the screen keeps drawing.
- **Live task:** show a loading spinner while waiting for `Future.delayed`.
- **Common mistake:** believing `async` moves heavy work to another thread. It doesn't.
- **References:** https://dart.dev/libraries/async/async-await · https://dart.dev/language/async · https://api.dart.dev/dart-async/Future-class.html

### Level 3: Advanced internals

#### 3.1 Widget, Element and RenderObject trees
- **Idea:** three cooperating trees.

| Tree | Job | Everyday comparison |
|---|---|---|
| Widget | Unchangeable description, cheap to recreate | Blueprint |
| Element | Holds the place in the tree and connects the other two | Site manager |
| RenderObject | Measures, positions and paints | The building |

- On rebuild, an element is reused if the new widget has the same `runtimeType` and `key`. Not every widget has a render object; `StatelessWidget`, for example, only builds other widgets.
- **Diagram:** three linked columns. On `setState`, the widgets are replaced while the elements and render objects stay.
- **Live task:** print `identityHashCode(context.findRenderObject())` in a button press, before and after a rebuild.
- **Common mistake:** believing that a rebuild redraws everything. `BuildContext` is really the element.
- **References:** https://docs.flutter.dev/resources/architectural-overview · https://docs.flutter.dev/resources/inside-flutter · https://api.flutter.dev/flutter/widgets/Widget-class.html · https://api.flutter.dev/flutter/widgets/Element-class.html · https://api.flutter.dev/flutter/rendering/RenderObject-class.html · https://api.flutter.dev/flutter/widgets/BuildContext-class.html

#### 3.2 Keys
- **Idea:** without keys, siblings are matched by position and type. A key adds identity, so state follows the right item.
- **Diagram:** two coloured stateful tiles swap. Without keys the colours stay behind; with keys they move.
- **Live task:** add `ValueKey`s to make the swap work.
- **Common mistake:** using the list index as the key, or making a `UniqueKey` in `build`, which throws the state away every time.
- **References:** https://api.flutter.dev/flutter/foundation/Key-class.html · https://api.flutter.dev/flutter/widgets/Widget/canUpdate.html · https://api.flutter.dev/flutter/foundation/ValueKey-class.html · https://api.flutter.dev/flutter/widgets/ObjectKey-class.html · https://api.flutter.dev/flutter/foundation/UniqueKey-class.html · https://api.flutter.dev/flutter/widgets/GlobalKey-class.html

#### 3.3 Ticker and VSync animation pipeline
- **Idea:** VSync is the display's signal that it is ready for a new frame. At 60 Hz there are about 16.7 ms per frame; at 120 Hz, about 8.3 ms.
- **Order of a frame:** VSync, tickers update animation values, build, layout, paint, then the engine draws the result.
- **Diagram:** a pulse moves through each stage under a time budget. A slow stage misses the deadline and a frame is dropped.
- **Live task:** run an `AnimationController` with `SingleTickerProviderStateMixin` and print its value.
- **Common mistake:** forgetting `controller.dispose()`.
- **References:** https://docs.flutter.dev/ui/animations · https://docs.flutter.dev/ui/animations/overview · https://docs.flutter.dev/ui/animations/tutorial · https://api.flutter.dev/flutter/scheduler/Ticker-class.html · https://api.flutter.dev/flutter/scheduler/TickerProvider-class.html · https://api.flutter.dev/flutter/widgets/SingleTickerProviderStateMixin-mixin.html · https://api.flutter.dev/flutter/animation/AnimationController-class.html · https://api.flutter.dev/flutter/scheduler/SchedulerBinding-mixin.html · https://docs.flutter.dev/perf/ui-performance

#### 3.4 Impeller rendering
- **Idea:** Impeller turns painting instructions into GPU work. It prepares its shaders (small GPU programs) when the engine is built, so the app avoids pauses to compile them while running.
- **Where:** the default on iOS and on Android API 29 and newer. Check the reference for other platforms.
- **Diagram:** two timelines. One compiles a shader mid-animation and stutters; the other has it ready.
- **Task:** run an animation on a phone in profile mode with `flutter run --profile`, and look at the frame chart in DevTools.
- **Common mistake:** expecting Impeller to fix slow Dart code. It only helps the drawing side.
- **References:** https://docs.flutter.dev/perf/impeller · https://docs.flutter.dev/perf/rendering-performance · https://docs.flutter.dev/tools/devtools/performance · https://api.flutter.dev/flutter/widgets/RepaintBoundary-class.html

#### 3.5 Dart event loop and microtasks
- **Idea:** an isolate does one thing at a time. Current code finishes first, then **all** microtasks, then **one** event, and the cycle repeats.
- **Diagram:** two queues feed one worker, and the microtask queue always empties first.
- **Live task:** predict the output before running it:

```dart
import 'dart:async';

void main() {
  print('1');
  Future(() => print('4'));
  scheduleMicrotask(() => print('3'));
  print('2');
}
```

  The numbers print in order: 1, 2, 3, 4.
- **Common mistake:** a microtask that keeps adding microtasks. Events never get a turn, so the app freezes.
- **References:** https://dart.dev/language/concurrency · https://dart.dev/libraries/dart-async · https://api.dart.dev/dart-async/scheduleMicrotask.html

#### 3.6 Isolates, SendPort and ReceivePort
- **Idea:** an isolate is a worker with its own memory and its own event loop. Isolates can't change each other's variables, so they send messages. A `ReceivePort` is a mailbox, and a `SendPort` is the address used to post to it.
- **Message cost:** most objects are copied. Unchangeable ones, such as strings, can be shared safely. `Isolate.exit` can hand over its result without a copy.
- **Diagram:** two separate memory boxes, with a message copied from one to the other. A second view shows the main isolate dropping frames until the work is moved out.
- **Local task:** save as `isolate_demo.dart` and run `dart run isolate_demo.dart`. This won't work in DartPad.

```dart
import 'dart:isolate';

void worker(SendPort replyTo) {
  var total = 0;
  for (var i = 1; i <= 1000000; i++) {
    total += i;
  }
  replyTo.send(total);
}

Future<void> main() async {
  final mailbox = ReceivePort();
  await Isolate.spawn(worker, mailbox.sendPort);
  final total = await mailbox.first;
  print('Total: $total');
}
```

- **In real apps:** start with `Isolate.run()` for a single job. Use ports for a worker that stays alive.
- **Common mistake:** using an isolate for a network request. Waiting is already handled by `async`; isolates are for heavy calculation.
- **References:** https://dart.dev/language/isolates · https://docs.flutter.dev/perf/isolates · https://api.dart.dev/dart-isolate/Isolate-class.html · https://api.dart.dev/dart-isolate/Isolate/run.html · https://api.dart.dev/dart-isolate/SendPort-class.html · https://api.dart.dev/dart-isolate/ReceivePort-class.html · https://api.flutter.dev/flutter/foundation/compute.html · https://docs.flutter.dev/cookbook/networking/background-parsing

## 5. Build order

| Phase | Result |
|---|---|
| 1 | Steps 1 to 7 of the build guide: site, lesson pages, both panes, BoxConstraints diagram |
| 2 | Lifecycle diagram, then Row/Column and "Everything is a widget" |
| 3 | Level 2 topics |
| 4 | Three trees, Keys, event loop |
| 5 | Ticker/VSync, Impeller, isolates |
| 6 | Reduced motion, keyboard and phone checks, then publish |

## 6. A lesson is finished when

- [ ] It explains one idea in plain words, and each new term is defined.
- [ ] The diagram works with the keyboard and has text for every step.
- [ ] The Dart code runs in DartPad, or the lesson says clearly that it must run locally.
- [ ] The official links open the right page.
- [ ] It is readable on a phone-width screen.
- [ ] `npm run lint` and `npm run build` pass.
