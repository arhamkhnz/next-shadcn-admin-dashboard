import { Bell, MessageSquarePlus, Search, Settings } from "lucide-react";

import { ScreenGuide } from "@/app/(main)/_components/screen-guide";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export function ChatHeader() {
  return (
    <header className="bg-background sticky top-0 z-50 flex h-(--header-height) w-full items-center border-b">
      <div className="flex h-full w-full items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {/* Keep the heading accessible and the search width stable on mobile. */}
          <h1 className="text-base font-medium text-nowrap max-sm:sr-only">Studio Chat</h1>
          <InputGroup className="h-7 w-full max-w-sm">
            <InputGroupInput
              aria-label="Search conversations"
              className="h-7 text-ellipsis"
              placeholder="Search conversations..."
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </div>
        <div className="flex items-center gap-1">
          {/* To remove the guide from Chat, delete ScreenGuide and its import.
              To disable all guides, set APP_CONFIG.showScreenGuide to false in src/config/app-config.ts. */}
          <ScreenGuide className="size-7" />
          <Button variant="ghost" size="icon-sm" aria-label="New conversation">
            <MessageSquarePlus />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Notifications">
            <Bell />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Settings">
            <Settings />
          </Button>
        </div>
      </div>
    </header>
  );
}
