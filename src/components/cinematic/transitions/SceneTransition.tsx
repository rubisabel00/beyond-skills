
export default function SceneTransition() {
  return (
    <div
      data-scene-transition
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        z-30 opacity-0
      "
      style={{
        background: `
          radial-gradient(
            ellipse at 65% 40%,
            #FFFFFF 0%,
            #E4F5EC 45%,
            #F8FAFC 100%
          )
        `,
      }}
    />
  );
}
