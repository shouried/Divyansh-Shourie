import { Hero } from "@/components/sections/hero";
import { Proof } from "@/components/sections/proof";
import { WorkStack } from "@/components/sections/work-stack";
import { Trail } from "@/components/sections/trail";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <WorkStack />
      <Trail />
      <About />
      <Contact />
    </>
  );
}
