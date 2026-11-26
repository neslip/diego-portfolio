import { notFound } from "next/navigation";
import { Cases } from "@/components/sections/cases";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { OpenSource } from "@/components/sections/open-source";
import { Stack } from "@/components/sections/stack";
import { SuccessCase } from "@/components/sections/success-case";
import { Summary } from "@/components/sections/summary";
import { getDictionary, hasLocale } from "@/content";
import { cvHref } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const cv = cvHref(locale);

  return (
    <>
      <Hero dict={dict} cv={cv} />
      <Summary dict={dict} />
      <Stack dict={dict} />
      <Cases dict={dict} />
      <SuccessCase dict={dict} />
      <OpenSource dict={dict} />
      <Experience dict={dict} />
      <Contact dict={dict} cv={cv} />
    </>
  );
}
