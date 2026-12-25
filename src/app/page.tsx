import Hero from "@/components/Hero";
import NumbersStrip from "@/components/NumbersStrip";
import LogoBelt from "@/components/LogoBelt";
import SelectedWork from "@/components/SelectedWork";
import AboutTeaser from "@/components/AboutTeaser";
import Field from "@/components/Field";

export default function Home() {
  return (
    <>
      <Hero />
      <NumbersStrip />
      <LogoBelt />
      <SelectedWork />
      <AboutTeaser />
      <Field />
    </>
  );
}
