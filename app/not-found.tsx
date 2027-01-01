import Link from "next/link";
import { MessagePage } from "@/components/message-page";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <MessagePage
      title="Page not found"
      description="The link may be wrong, or the board may have been deleted."
    >
      <Button asChild>
        <Link href="/">Go to homepage</Link>
      </Button>
    </MessagePage>
  );
}
