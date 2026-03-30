import { Toilet, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Toilet className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-primary">FindALoo</span>
              <span className="ml-2 text-sm text-muted-foreground">
                Nature calls, FindALoo answers.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="h-3.5 w-3.5 fill-primary text-primary" />{" "}
            in India
          </div>
        </div>

        <div className="mt-6 border-t pt-4 text-center text-xs text-muted-foreground">
          <p>
            Data is for reference only. Toilet availability and status may
            change. Report issues to BBMP.
          </p>
        </div>
      </div>
    </footer>
  );
}
