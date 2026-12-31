import {lessons} from "@/data/lessons";

export default function Home() {
  return (
    <div>
      <h1> MY FLUTTER VISUALIZER</h1>
      <ul>
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <h2>{lesson.title}</h2>
            <p>{lesson.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}