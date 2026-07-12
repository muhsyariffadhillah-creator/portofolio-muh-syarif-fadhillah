import BlueprintBackground from "./BlueprintBackground";
import Hero from "./Hero";
import BinderCover from "../Binder/BinderCover";

export default function Landing() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      <BlueprintBackground />

      <Hero />

      <BinderCover />

    </section>
  );
}