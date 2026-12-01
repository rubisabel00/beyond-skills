
import MainNavbar from "@/components/layout/MainNavbar";
import HeroScene from "@/components/scenes/hero/HeroScene";

const upcomingScenes = [
  {
    id: "potencial",
    number: "02",
    title: "Descubre tu potencial.",
  },
  {
    id: "habilidades",
    number: "03",
    title: "Fortalece tus habilidades.",
  },
  {
    id: "tecnologia",
    number: "04",
    title: "Experimenta la realidad mixta.",
  },
  {
    id: "simulacion",
    number: "05",
    title: "Aprende haciendo.",
  },
  {
    id: "impacto",
    number: "06",
    title: "Mide tu evolución.",
  },
  {
    id: "experiencia",
    number: "07",
    title: "Tu transformación comienza aquí.",
  },
];

export default function Home() {
  return (
    <>
      <MainNavbar />

      <main>
        <HeroScene />

        {upcomingScenes.map((scene, index) => (
          <section
            key={scene.id}
            id={scene.id}
            className={`flex min-h-[100svh] scroll-mt-[88px] flex-col items-center justify-center px-6 text-center ${
              index  === 0
                ? 
                  "bg-[#F8FAFC]"
                : index % 2 === 0
                  ? "bg-white"
                  : "bg-[#EAF4FA]"
            }`}
          >
            <span className="mb-6 text-sm font-semibold tracking-[0.2em] text-[#15803D]">
              ESCENA {scene.number} / 07
            </span>

            <h2 className="max-w-5xl text-5xl font-bold lg:text-7xl">
              {scene.title}
            </h2>

            <p className="mt-6 text-[#475569]">
              Próximamente: experiencia cinematográfica.
            </p>
          </section>
        ))}
      </main>
    </>
  );
}
