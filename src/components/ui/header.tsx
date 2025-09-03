import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface HeaderProps {
  showUserAvatar?: boolean;
  userInitials?: string;
}

export function Header({
  showUserAvatar = false,
  userInitials = "CL",
}: HeaderProps) {
  return (
    <div className="sticky top-4 z-50 w-full">
      <Card className="border-0 rounded-lg shadow-lg bg-background mx-6 mt-4 mb-2">
        <div className="mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary hover:bg-primary/90 transition-colors">
                  <span className="text-sm font-bold text-primary-foreground">
                    S
                  </span>
                </div>
                <span className="text-xl font-semibold text-foreground tracking-tight">
                  Scribe
                </span>
              </div>
            </div>
            {showUserAvatar && (
              <Avatar className="h-10 w-10 cursor-pointer ring-offset-background transition-all hover:ring-2 hover:ring-ring hover:ring-offset-2">
                <AvatarFallback className="bg-muted text-muted-foreground font-medium hover:bg-muted/80 transition-colors">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
