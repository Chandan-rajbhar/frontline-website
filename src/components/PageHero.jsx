export default function PageHero({ h1, h2, bgImage }) {
  return (
    <section
      className="relative w-full h-[300px] md:h-[360px] bg-cover bg-center flex flex-col items-center justify-center text-center px-6"
      style={{
        backgroundImage: `linear-gradient(rgba(12, 11, 11, 0.58), rgba(12, 11, 11, 0.65)), url("${bgImage}")`,
      }}
    >
      <h1 className="font-oswald text-[32px] sm:text-[48px] md:text-[64px] font-normal text-[#ffffff] uppercase leading-[1.1] max-w-full break-words">
        {h1}
      </h1>
      {h2 && (
        <h2 className="mt-2 font-oswald text-[17px] sm:text-[22px] md:text-[26px] font-normal text-[#ffcd01] uppercase tracking-wide max-w-full break-words">
          {h2}
        </h2>
      )}
    </section>
  );
}
