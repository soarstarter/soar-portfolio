import { Separator } from "@/components/ui/separator";
import { experience } from "@/data/home";

export function WorkExperience() {
  return (
    <div>
      <h2 className="text-xl sm:text-xl lg:text-2xl font-medium">
        {experience.title}
      </h2>
      <div className="mt-4 flex flex-col gap-2">
        {experience.items.map((item) => (
          <div
            key={item.company.name}
            className="flex items-center text-nowrap gap-2 text-muted-foreground"
          >
            <p className="text-sm">{item.date}</p>
            <Separator className="flex-1" />
            <a
              href={item.company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:underline"
            >
              <span className="text-sm">{item.position}</span>
              <span
                className="font-medium"
                style={{ color: item.company.color }}
              >
                {item.company.name}
              </span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
