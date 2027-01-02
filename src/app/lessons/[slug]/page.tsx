import { notFound } from "next/navigation";
import { getLesson,lessons } from "@/data/lessons";
import Link from "next/link";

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
    <main className="mx-auto w-full max-w-3xl p-8">
        <Link href= "/" className="text-sky-600">
        All lessons
        </Link>
      <h1 className="text-3xl font-bold">{lesson.title}</h1>
      <p className="mt-4"> {lesson.summary}</p>

      <ul className="mt-4 list-disc space-y-1 pl-5">
      {lesson.explanation.map((point) => (
        <li key ={point}>{point}</li>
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