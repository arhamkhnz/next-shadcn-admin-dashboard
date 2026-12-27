import { MessageCircleQuestionMark } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { APP_CONFIG } from "@/config/app-config";

const { repository } = APP_CONFIG;
const dashboardPath = "src/app/(main)/dashboard";
const crmPath = `${dashboardPath}/crm`;

const questions = [
  {
    id: "license",
    question: "Is Studio Admin free to use?",
    answer: (
      <>
        Yes, you can use and modify Studio Admin for personal and commercial projects under the{" "}
        <a href={`${repository}/blob/main/LICENSE`}>MIT License</a>.
      </>
    ),
  },
  {
    id: "editions",
    question: "Which edition should I choose?",
    answer:
      "All four editions include the same screens. " +
      "Choose the one that best fits your team’s tech stack and project requirements.",
  },
  {
    id: "saas",
    question: "Can I use Studio Admin for a SaaS product?",
    answer:
      "Yes. Studio Admin includes screens for managing users, roles, and invoices. " +
      "You’ll need to connect your own backend, authentication, and billing.",
  },
  {
    id: "setup",
    question: "Do I need a database or API keys to run the demo?",
    answer: (
      <>
        No. The demo uses sample data. To run it locally, you’ll need Node.js and npm.{" "}
        <a href="#variants">See the setup steps for your edition</a>.
      </>
    ),
  },
  {
    id: "screens",
    question: "Can I use just one screen in my app?",
    answer: (
      <>
        Yes. You can keep your own header and sidebar. To add the{" "}
        <a href={`${repository}/tree/main/${crmPath}`}>CRM screen</a>, copy its <code>page.tsx</code> file and{" "}
        <code>_components</code> folder into your app. Then add any shared files and packages the screen needs.
      </>
    ),
  },
  {
    id: "data",
    question: "How do I use my own data?",
    answer: (
      <>
        Load records from your API instead of the sample data. For the CRM, make sure each deal has the{" "}
        <a href={`${repository}/blob/main/${crmPath}/_components/opportunities-table/schema.ts`}>expected fields</a>,
        including stage and health.
      </>
    ),
  },
  {
    id: "auth",
    question: "Are sign-in and permissions built in?",
    answer:
      "No. The demo forms check what you enter but don’t create accounts or sign you in. " +
      "Connect your own sign-in provider and check permissions on your server.",
  },
  {
    id: "preferences",
    question: "How do I change the default theme and layout?",
    answer: (
      <>
        Use the gear icon in the dashboard to change your own settings. To set defaults for new visitors, update{" "}
        <code>defaultValue</code> for each setting in{" "}
        <a href={`${repository}/blob/main/src/lib/preferences/preferences-config.ts`}>preferences-config.ts</a>.
      </>
    ),
  },
  {
    id: "languages",
    question: "Does Studio Admin support multiple languages and RTL?",
    answer:
      "Studio Admin ships in English. " +
      "Translations and right-to-left (RTL) layouts aren’t built in, but you can add both to your project.",
  },
  {
    id: "navigation",
    question: "How do I add a page to the sidebar?",
    answer: (
      <>
        Copy a link in <a href={`${repository}/blob/main/src/navigation/sidebar/sidebar-items.ts`}>sidebar-items.ts</a>{" "}
        and update its ID, title, and URL. For <code>reports/page.tsx</code> in the Next.js{" "}
        <a href={`${repository}/tree/main/${dashboardPath}`}>dashboard folder</a>, use <code>/dashboard/reports</code>.
      </>
    ),
  },
];

export function FAQ() {
  return (
    <section aria-labelledby="faq" className="flex flex-col items-center gap-6 py-16 sm:gap-8 sm:py-20 lg:py-24">
      <h2
        id="faq"
        className="flex scroll-mt-12 items-center justify-center gap-[0.26em] text-[clamp(1.625rem,8vw,2.75rem)] leading-[1.09] font-[652] tracking-[-0.045em]"
      >
        Common{" "}
        <span
          aria-hidden
          className="bg-primary text-primary-foreground grid size-[0.92em] place-items-center rounded-[24%] shadow-sm"
        >
          <MessageCircleQuestionMark className="size-[0.6em]" />
        </span>{" "}
        questions
      </h2>
      <Accordion type="multiple" defaultValue={["license"]} className="max-w-3xl">
        {questions.map(({ id, question, answer }) => (
          <AccordionItem key={id} value={id} className="group/faq py-2">
            <AccordionTrigger className="cursor-pointer items-center gap-4 py-3 transition-colors hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 motion-reduce:transition-none sm:py-4">
              <span className="text-base leading-snug tracking-tight text-balance sm:text-lg">{question}</span>
            </AccordionTrigger>
            {/* Keep answers in the initial HTML and animate only the answer row. */}
            <div className="grid grid-rows-[0fr] group-data-closed/faq:invisible group-data-open/faq:grid-rows-[1fr] motion-safe:transition-[grid-template-rows,visibility] [&>[role=region]]:animate-none">
              <AccordionContent forceMount className="h-auto pb-3 sm:pr-9 sm:pb-4">
                <p className="text-muted-foreground [&_a]:text-foreground [&_a]:decoration-border [&_a:hover]:decoration-foreground [&_code]:bg-muted [&_code]:text-foreground text-[0.9375rem] leading-relaxed text-pretty sm:text-base/relaxed [&_code]:rounded-md [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:whitespace-nowrap">
                  {answer}
                </p>
              </AccordionContent>
            </div>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
