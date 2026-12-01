import { ArrowUpRight, ArrowDown } from "lucide-react";

export default function HeroContent() {
  return (
    <div className="relative z-10 flex flex-col items-start">
      <span
        data-reveal
        className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#15803D]"
      >
        01 / Una nueva forma de aprender
      </span>

      <h1 className="text-[clamp(3rem,6vw,7rem)] font-bold leading-[0.95] tracking-[-0.05em]">
        <span data-reveal className="block">
          EL FUTURO ES
        </span>

        <span
          data-reveal
          className="
    mt-2 block
    bg-gradient-to-r
    from-[#166534]
    via-[#15803D]
    to-[#39A900]
    bg-clip-text
    text-transparent
  "
        >
          HUMANO.
        </span>
      </h1>

      <p
        data-reveal
        className="mt-8 max-w-xl text-lg leading-relaxed text-[#475569] lg:text-xl"
      >
        Desarrolla tus habilidades blandas a través de experiencias inmersivas
        que conectan la tecnología con tu potencial humano.
      </p>

      <div data-reveal className="mt-10 flex flex-wrap gap-4">
        <a
          href="#potencial"
          className="cinematic-button flex items-center gap-2 rounded-full bg-[#15803D] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#166534]"
        >
          Explorar experiencia
          <ArrowUpRight size={20} />
        </a>

        <a
          href="#tecnologia"
          className="cinematic-button flex items-center gap-2 rounded-full border border-[#15803D] px-7 py-4 font-semibold text-[#15803D] transition-colors hover:bg-green-50"
        >
          Conocer el proyecto
          <ArrowDown size={18} />
        </a>
      </div>
    </div>
  );
}
