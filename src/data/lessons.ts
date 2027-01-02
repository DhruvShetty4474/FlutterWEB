export type Lesson = {
    slug: string;
    title: string;
    summary: string;
    explanation: string[];
    docsUrl: string;
};

export const lessons: Lesson[] = [
    {
        slug: "box-constraints",
        title: "BoxConstraints",
        summary: "How a parent widget limits the size of its child.",
        explanation: [
            "A parent gives its child limits: a minimum and maximum width and height.",
            "The child picks its own size, but it must stay inside those limits.",
            "The parent then decides where to put the child.",
          ],
          docsUrl: "https://docs.flutter.dev/ui/layout/constraints",
    },
    {
        slug: "stateful-lifecycle",
        title: "StatefulWidget lifecycle",
        summary: "What happens from the birth of a State object to its removal.",
        explanation: [
            "initState runs once, when the State object is created. Set things up here.",
            "build runs whenever Flutter needs a fresh description of the screen.",
            "setState says: my data changed, please build again.",
            "dispose runs once, at the end. Clean up here.",
          ],
          docsUrl: "https://api.flutter.dev/flutter/widgets/State-class.html",
      },
];



export function getLesson(slug: string) {
    return lessons.find((lesson) => lesson.slug === slug);
  }