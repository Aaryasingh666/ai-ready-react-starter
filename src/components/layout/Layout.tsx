import { Footer } from "./Footer";
import Navigation from "./Navigation";
import { Toaster } from "react-hot-toast";
import type { PropsWithChildren } from "react";

// now we don't need helmet package for seo we can directly use title & meta tags in components
const Layout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <Navigation />
      <Toaster />
      <main>{children}</main>
      <Footer />
    </>
  );
};
export default Layout;
