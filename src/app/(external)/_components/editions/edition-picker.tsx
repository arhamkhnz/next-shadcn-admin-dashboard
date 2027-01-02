import { Fragment } from "react";

import { cn } from "cn";
import { ArrowUpRight, Check, Component as ComponentIcon, Terminal } from "lucide-react";
import { siGithub } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getEventProps } from "@/lib/analytics";

import { SectionHeading, SectionIcon } from "../section-heading";
import { editions, TechnologyIcon } from "./edition-options";

const tileClassName = `grid size-10 place-items-center rounded-[24%] p-1.5 shadow-sm inset-ring-1 inset-ring-foreground/10
  motion-safe:transition-transform motion-safe:duration-200 sm:size-12 sm:p-2`;

export function EditionPicker() {
  return (
    <section aria-labelledby="editions" className="flex flex-col gap-9 py-16 sm:gap-12 sm:py-20 lg:py-24">
      {/* Keep existing links to #variants working. */}
      <div id="variants" className="flex scroll-mt-12 flex-col items-center gap-4 text-center">
        <SectionHeading id="editions" compact>
          Choose your{" "}
          <SectionIcon>
            <ComponentIcon className="fill-current" strokeWidth={1.25} />
          </SectionIcon>{" "}
          edition
        </SectionHeading>
        <p className="text-muted-foreground leading-relaxed text-balance sm:text-lg">
          Start with the stack you already use.
        </p>
      </div>
      <Tabs defaultValue={editions[0].id} className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-3 sm:gap-4">
        <TabsList
          aria-label="Dashboard edition"
          className="grid w-full grid-cols-2 gap-3 bg-transparent p-0 group-data-horizontal/tabs:h-auto sm:gap-4 lg:grid-cols-5"
        >
          {editions.map(({ id, framework, library, label }) => (
            <TabsTrigger
              key={id}
              value={id}
              {...getEventProps("Edition Clicked", { source: "Landing Page - Editions", edition: label })}
              className="group/edition border-border bg-muted/50 text-foreground data-active:border-foreground dark:text-foreground dark:data-active:border-foreground dark:data-active:bg-background h-auto min-w-0 cursor-pointer flex-col gap-4 rounded-xl px-1 py-5 text-[0.8125rem] tracking-tight group-data-[variant=default]/tabs-list:data-active:shadow-none max-lg:last:col-span-2 max-lg:last:flex-row min-[23rem]:text-sm sm:py-6 lg:text-base"
            >
              <span
                aria-hidden
                className="bg-foreground text-background absolute top-2.5 right-2.5 grid size-4 place-items-center rounded-full opacity-0 transition-opacity group-data-active/edition:opacity-100 sm:top-3 sm:right-3"
              >
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              <span aria-hidden className="flex">
                <span
                  className={cn(
                    tileClassName,
                    framework.color,
                    "-rotate-10 motion-safe:group-hover/edition:-translate-x-1 motion-safe:group-hover/edition:-rotate-14",
                  )}
                >
                  <TechnologyIcon tech={framework} />
                </span>
                <span
                  className={cn(
                    tileClassName,
                    library.color,
                    "-ms-1.5 rotate-10 motion-safe:group-hover/edition:translate-x-1 motion-safe:group-hover/edition:rotate-14",
                  )}
                >
                  <TechnologyIcon tech={library} />
                </span>
              </span>
              <span>
                {framework.name} <span className="text-muted-foreground">+</span> {library.name}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {/* Share a grid cell so wrapping a longer command never shifts the actions. */}
        {editions.map(({ id, framework, library, repository, label }) => {
          const stack = `${framework.name} with ${library.name}`;
          const eventParams = { source: "Landing Page - Editions", edition: label };
          const commands = [
            `git clone ${repository}.git`,
            `cd ${repository.split("/").at(-1)}`,
            "npm install",
            "npm run dev",
          ];

          return (
            <TabsContent
              key={id}
              value={id}
              forceMount
              tabIndex={-1}
              className="col-start-1 row-start-2 flex min-w-0 flex-col gap-6 data-[state=inactive]:invisible sm:gap-8"
            >
              <CodeBlock className="border-border grow rounded-xl">
                <CodeBlockHeader className="bg-muted/50 flex-wrap border-b px-4 pb-3">
                  <CodeBlockTitle className="flex items-center *:[svg]:me-2">
                    <Terminal aria-hidden className="size-4" />
                    Run locally
                  </CodeBlockTitle>
                  <CodeBlockActions>
                    <Button asChild variant="ghost" size="sm" className="h-8">
                      <a
                        href={`${repository}#run-locally`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Setup guide for ${stack}`}
                        {...getEventProps("Setup Guide Clicked", eventParams)}
                      >
                        Setup guide
                        <ArrowUpRight aria-hidden data-icon="inline-end" />
                      </a>
                    </Button>
                    <Separator orientation="vertical" className="h-4 data-vertical:self-center" />
                    <CodeBlockCopyButton
                      value={commands.join("\n")}
                      size="icon"
                      aria-label={`Copy setup commands for ${stack}`}
                      {...getEventProps("Copy Commands Clicked", eventParams)}
                    />
                  </CodeBlockActions>
                </CodeBlockHeader>
                <CodeBlockContent
                  wrap
                  className="p-4 text-xs leading-6 group-has-data-[slot=code-block-header]/code-block:pt-4 sm:text-sm sm:leading-7"
                >
                  {commands.map((command) => (
                    <CodeBlockLine
                      key={command}
                      className="grid grid-cols-[1rem_1fr] gap-2 wrap-anywhere before:min-w-0 before:text-center before:content-['$'/''] before:select-none"
                    >
                      {/* Prefer wrapping at URL path boundaries on narrow screens. */}
                      {command.split(/(?<=\w\/)/).map((part, index) => (
                        <Fragment key={part}>
                          {index > 0 && <wbr />}
                          {part}
                        </Fragment>
                      ))}
                    </CodeBlockLine>
                  ))}
                </CodeBlockContent>
              </CodeBlock>
              <Button
                asChild
                size="lg"
                className="h-11 gap-2 self-center pr-4 text-[0.9375rem] leading-5 font-[550] tracking-[-0.01em] has-data-[icon=inline-start]:pl-3.5"
              >
                <a
                  href={repository}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View on GitHub — ${stack}`}
                  {...getEventProps("GitHub Clicked", eventParams)}
                >
                  <SimpleIcon icon={siGithub} aria-hidden data-icon="inline-start" className="fill-current" />
                  View on GitHub
                </a>
              </Button>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
}
