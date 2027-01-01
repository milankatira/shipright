"use client";

import { MessagePage } from "@/components/message-page";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <MessagePage
      title="This page didn't load"
      description="Something went wrong on our side. Trying again often fixes it."
    >
      <Button onClick={reset}>Try again</Button>
    </MessagePage>
  );
}
