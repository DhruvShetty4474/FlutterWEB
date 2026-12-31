export type Lesson = {
    slug: string;
    title: string;
    summary: string;
};

export const lessons: Lesson[] = [
    {
        slug: "box-constraints",
        title: "BoxConstraints",
        summary: "How a parent widget limits the size of its child.",
    },
    {
        slug: "stateful-lifecycle",
        title: "StatefulWidget lifecycle",
        summary: "What happens from the birth of a State object to its removal.",
      },
];