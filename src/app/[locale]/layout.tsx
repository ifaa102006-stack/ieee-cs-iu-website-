import "@/app/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { DICTIONARY } from "@/data/dictionary";
import { LOCALES, getDirection, isLocale } from "@/lib/i18n";
import { fontVariablesClass } from "@/lib/fonts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export const dynamicParams = false;

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const dict = DICTIONARY[locale];
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://ieee-cs-iu.vercel.app"
    ),
    title: {
      default: dict.brandTag,
      template: `%s | ${dict.brandTag}`,
    },
    description: dict.home.subheadline,
    openGraph: {
      title: dict.brandTag,
      description: dict.home.subheadline,
      images: ["/brand/cs-iu-icon-512.png"],
      locale: locale === "ar" ? "ar_JO" : "en_US",
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const dir = getDirection(locale);

  return (
    <html lang={locale} dir={dir} className={fontVariablesClass}>
      <head>
        <link rel="icon" href="/brand/cs-iu-icon-512.png" type="image/png" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-ink">
        <Navbar locale={locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
