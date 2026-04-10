import { FolderPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ProjectsSection = () => {
  return (
    <section className="mb-10">
      {/* Visual separator */}
      <div className="border-t border-border my-8" />

      {/* Section header */}
      <div className="flex items-center gap-2 mb-1">
        <h2 className="text-sm font-semibold tracking-[0.08em] uppercase text-foreground">
          Projects
        </h2>
        <Badge variant="secondary" className="text-[10px] px-1.5 py-0.5 font-mono text-muted-foreground">
          Coming soon
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Track initiatives and map them to your skills and strategy.
      </p>

      {/* Coming soon state */}
      <div className="border border-dashed border-border rounded-xl p-8 flex flex-col items-center text-center opacity-60">
        <FolderPlus className="h-10 w-10 text-muted-foreground/40 mb-4" />
        <p className="text-sm text-muted-foreground max-w-xs">
          Group related tasks under a project to track progress separately. This feature is under development.
        </p>
      </div>
    </section>
  );
};

export default ProjectsSection;
