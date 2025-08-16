import type { Metadata } from "next";
import { ClientProviders } from "@/components/ClientProviders";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Rick & Morty Challenge",
  description: "Next.js challenge with Rick & Morty GraphQL API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ paddingBottom: '70px' }}>
        <ClientProviders>
          {children}
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
