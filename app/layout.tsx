import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ClientLayout } from "@/components/ClientLayout";
import { messages } from "@/messages";

export const metadata: Metadata = {
  title: messages.metadata.title,
  description: messages.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ paddingBottom: '70px' }} suppressHydrationWarning>
        <ClientLayout>
          {children}
          <Footer />
        </ClientLayout>
      </body>
    </html>
  );
}
