import Link from "next/link";

import { ScreenGuide } from "@/app/(main)/_components/screen-guide";
import { createScreenMetadata } from "@/app/social/screen-metadata";
import { AppLogo } from "@/components/app-logo";

import { RegisterForm } from "../../_components/register-form";
import { GoogleButton } from "../../_components/social-auth/google-button";

export const metadata = createScreenMetadata({
  title: "Split-Screen Signup Page with shadcn/ui",
  description: "A split-screen signup page with a welcome panel for new users and a single-column layout on mobile.",
  canonical: "/auth/v1/register",
});

export default function RegisterV1() {
  return (
    <div className="flex h-dvh">
      {/* To remove the guide from this signup page, delete the div below and the ScreenGuide import.
          To disable all guides, set APP_CONFIG.showScreenGuide to false in src/config/app-config.ts. */}
      <div className="absolute top-2 left-2">
        <ScreenGuide />
      </div>
      <div className="bg-background flex w-full items-center justify-center p-8 lg:w-2/3">
        <div className="w-full max-w-md space-y-10 py-24 lg:py-32">
          <div className="space-y-4 text-center">
            <div className="font-medium tracking-tight">Register</div>
            <div className="text-muted-foreground mx-auto max-w-xl">
              Fill in your details below. We promise not to quiz you about your first pet&apos;s name (this time).
            </div>
          </div>
          <div className="space-y-4">
            <RegisterForm />
            <GoogleButton className="w-full" variant="outline" />
            <p className="text-muted-foreground text-center text-xs">
              Already have an account?{" "}
              <Link prefetch={false} href="login" className="text-primary">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="bg-primary hidden lg:block lg:w-1/3">
        <div className="flex h-full flex-col items-center justify-center p-12 text-center">
          <div className="space-y-6">
            <AppLogo className="text-primary-foreground mx-auto size-12" />
            <div className="space-y-2">
              <h1 className="text-primary-foreground text-5xl font-light">Welcome!</h1>
              <p className="text-primary-foreground/80 text-xl">You&apos;re in the right place.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
