import { about } from "@/data/home";

export function AboutSection() {
  return (
    <div>
      <h2 className="text-xl sm:text-xl lg:text-2xl font-medium">
        {about.title}
      </h2>
      <div className="mt-3 text-sm text-muted-foreground space-y-3">
        {about.description.split("\n").map((paragraph) => (
          <p key={paragraph.slice(0, 30)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
