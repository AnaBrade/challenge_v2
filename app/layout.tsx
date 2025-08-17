import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ClientLayout } from "@/components/ClientLayout";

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
    <html lang="en">
      <body style={{ paddingBottom: '70px' }}>
        <ClientLayout>
          {children}
          <Footer />
        </ClientLayout>
      </body>
    </html>
  );
}
