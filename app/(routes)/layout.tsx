import { SiteNav } from "../components/SiteNav";

export default function RoutesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteNav />
      {children}
    </>
  );
}
