import Button from "../ui/Button";
import Reveal from "../Reveal";

export default function HomeCTA() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to transform your business?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Let's discuss your project and build something exceptional together.
          </p>
          <Button href="/start-project" variant="accent" className="px-10 py-4 text-lg">
            Start Your Project Today
          </Button>
        </Reveal>
      </div>
    </section>
  );
}