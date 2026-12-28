import { createScreenMetadata } from "@/app/social/screen-metadata";
import { getValueFromCookie } from "@/server/server-actions";

import { mails } from "./_components/data";
import { MailComponent } from "./_components/mail";
import { formatMailDates } from "./_components/mail-dates";
import { getMailLayout, MAIL_LAYOUT_COOKIE } from "./_components/mail-layout-config";

export const metadata = createScreenMetadata({
  title: "Email Inbox with shadcn/ui",
  description: "An email inbox with pinned messages, a reading pane on desktop, and a full message view on mobile.",
  canonical: "/mail",
});

export default async function Page() {
  const layoutCookie = await getValueFromCookie(MAIL_LAYOUT_COOKIE);
  const now = new Date();
  const messages = mails.map((mail) => ({ ...mail, ...formatMailDates(mail.receivedAt, now) }));

  return (
    <div className="h-dvh min-h-0 overflow-hidden">
      <MailComponent mails={messages} defaultLayout={getMailLayout(layoutCookie)} />
    </div>
  );
}
