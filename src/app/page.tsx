import Link from "next/link";
import {ArrowRight} from "lucide-react";
import { lessons } from "@/data/lessons";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl p-8">
      <h1 className="text-4xl font-bold">Flutter Visualizer</h1>

      <ul className="mt-8 space-y-4">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link href={`/lessons/${lesson.slug}`}
            className="flex items-center justify-between rounded-xl border border-zinc-500/30 p-5 hover:border-sky-500"
            >
              <div>
                <h2 className="text-xl font-semibold">{lesson.title}</h2>
                <p className="text-zinc-500">{lesson.summary}</p>
                </div>
                <ArrowRight aria-hidden="true"/>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}