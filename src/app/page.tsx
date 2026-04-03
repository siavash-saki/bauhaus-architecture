export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bauhaus-white text-bauhaus-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bauhaus-black text-bauhaus-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-bauhaus-red" />
            <span className="text-sm font-mono tracking-[0.3em] uppercase">
              Bauhaus
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-xs tracking-[0.2em] uppercase">
            <a href="#origins" className="hover:text-bauhaus-yellow transition-colors">Origins</a>
            <a href="#principles" className="hover:text-bauhaus-yellow transition-colors">Principles</a>
            <a href="#masters" className="hover:text-bauhaus-yellow transition-colors">Masters</a>
            <a href="#buildings" className="hover:text-bauhaus-yellow transition-colors">Buildings</a>
            <a href="#legacy" className="hover:text-bauhaus-yellow transition-colors">Legacy</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Geometric background */}
        <div className="absolute inset-0">
          <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-bauhaus-red opacity-90" />
          <div className="absolute top-[30%] right-[10%] w-48 h-48 rounded-full bg-bauhaus-blue opacity-90" />
          <div className="absolute bottom-[15%] left-[20%] w-0 h-0 border-l-[100px] border-r-[100px] border-b-[173px] border-l-transparent border-r-transparent border-b-bauhaus-yellow opacity-90" />
          <div className="absolute bottom-[10%] right-[15%] w-32 h-96 bg-bauhaus-black opacity-20" />
          <div className="absolute top-[60%] left-[50%] w-24 h-24 border-4 border-bauhaus-black opacity-30 rotate-45" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <p className="text-xs tracking-[0.5em] uppercase mb-6 text-bauhaus-black/60 font-mono">
            1919 — Weimar, Germany
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-8">
            BAU
            <span className="text-bauhaus-red">HAUS</span>
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto leading-relaxed text-bauhaus-black/80">
            Where art met industry. Where form followed function.
            Where modern design was born.
          </p>
          <div className="mt-12 flex justify-center gap-4">
            <div className="w-16 h-1 bg-bauhaus-red" />
            <div className="w-16 h-1 bg-bauhaus-blue" />
            <div className="w-16 h-1 bg-bauhaus-yellow" />
          </div>
        </div>
      </header>

      {/* Origins Section */}
      <section id="origins" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-bauhaus-red flex items-center justify-center text-white font-mono text-sm">
                01
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Origins
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-bauhaus-black/70 mb-6">
              The Staatliches Bauhaus was founded in 1919 by architect Walter
              Gropius in Weimar, Germany. Born from the ashes of World War I, it
              sought to reunite art and craft, creating a new unity between
              artistic disciplines and industrial production.
            </p>
            <p className="text-lg leading-relaxed text-bauhaus-black/70 mb-6">
              Gropius envisioned a school where painters, sculptors, and
              architects would work together, breaking down the barriers between
              &ldquo;fine&rdquo; and &ldquo;applied&rdquo; art. The name itself
              — <em>Bauhaus</em> — inverts the German word{" "}
              <em>Hausbau</em> (building of a house), signaling a radical
              rethinking of how we construct our world.
            </p>
            <p className="text-lg leading-relaxed text-bauhaus-black/70">
              The school operated across three cities — Weimar (1919–1925),
              Dessau (1925–1932), and Berlin (1932–1933) — before being shut
              down under Nazi pressure. Its 14 years of existence would reshape
              design for the next century.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square bg-bauhaus-black p-12 flex flex-col justify-between">
              <div className="text-bauhaus-white">
                <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2">
                  Timeline
                </p>
                <div className="space-y-4 mt-6">
                  {[
                    { year: "1919", event: "Founded in Weimar by Walter Gropius" },
                    { year: "1923", event: "First major exhibition — Art and Technology" },
                    { year: "1925", event: "Moved to Dessau — iconic building designed" },
                    { year: "1928", event: "Hannes Meyer becomes director" },
                    { year: "1930", event: "Mies van der Rohe takes leadership" },
                    { year: "1933", event: "Closed under Nazi pressure in Berlin" },
                  ].map((item) => (
                    <div key={item.year} className="flex gap-4 items-start">
                      <span className="font-mono text-bauhaus-yellow text-sm shrink-0">
                        {item.year}
                      </span>
                      <span className="text-sm text-bauhaus-white/70">
                        {item.event}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 mt-8">
                <div className="h-2 flex-1 bg-bauhaus-red" />
                <div className="h-2 flex-1 bg-bauhaus-yellow" />
                <div className="h-2 flex-1 bg-bauhaus-blue" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section id="principles" className="py-32 px-6 bg-bauhaus-black text-bauhaus-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 bg-bauhaus-blue flex items-center justify-center text-white font-mono text-sm">
              02
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Principles
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Form Follows Function",
                color: "bg-bauhaus-red",
                shape: "w-20 h-20",
                description:
                  "Every element serves a purpose. Ornament is stripped away, leaving only what is essential. The beauty of a building emerges from the honesty of its construction and the clarity of its purpose.",
              },
              {
                title: "Unity of Art & Technology",
                color: "bg-bauhaus-blue",
                shape: "w-20 h-20 rounded-full",
                description:
                  "The artist and the craftsman are one. Bauhaus dissolved the hierarchy between fine arts and applied arts, embracing industrial materials and mass production as vehicles for aesthetic expression.",
              },
              {
                title: "Gesamtkunstwerk",
                color: "bg-bauhaus-yellow",
                shape: "w-0 h-0 border-l-[40px] border-r-[40px] border-b-[70px] border-l-transparent border-r-transparent border-b-bauhaus-yellow",
                description:
                  "The total work of art. Architecture, furniture, typography, textiles — everything within a space is designed as a unified whole. Each element speaks the same visual language.",
              },
            ].map((principle) => (
              <div key={principle.title} className="space-y-6">
                <div
                  className={
                    principle.shape.includes("border")
                      ? principle.shape
                      : `${principle.shape} ${principle.color}`
                  }
                />
                <h3 className="text-2xl font-bold">{principle.title}</h3>
                <p className="text-bauhaus-white/60 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-24 border-t border-bauhaus-white/10 pt-12">
            <blockquote className="text-2xl md:text-3xl font-light italic max-w-4xl leading-relaxed">
              &ldquo;The ultimate aim of all creative activity is the
              building. The decoration of buildings was once the noblest
              function of fine arts, and fine arts were indispensable to great
              architecture.&rdquo;
              <footer className="mt-6 text-sm font-mono tracking-[0.2em] uppercase text-bauhaus-yellow not-italic">
                — Walter Gropius, 1919 Manifesto
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Masters Section */}
      <section id="masters" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 bg-bauhaus-yellow flex items-center justify-center text-bauhaus-black font-mono text-sm">
              03
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              The Masters
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Walter Gropius",
                role: "Founder & Director (1919–1928)",
                color: "border-bauhaus-red",
                contribution:
                  "Architect and visionary who founded the school and designed the iconic Dessau building. Emigrated to the US and taught at Harvard, spreading Bauhaus ideals globally.",
              },
              {
                name: "Ludwig Mies van der Rohe",
                role: "Director (1930–1933)",
                color: "border-bauhaus-blue",
                contribution:
                  "Pioneer of the 'less is more' philosophy. His Barcelona Pavilion and Farnsworth House remain touchstones of modern architecture's pursuit of simplicity.",
              },
              {
                name: "László Moholy-Nagy",
                role: "Master of the Metal Workshop",
                color: "border-bauhaus-yellow",
                contribution:
                  "Photographer, painter, and theorist who championed the integration of technology and art. Founded the New Bauhaus in Chicago in 1937.",
              },
              {
                name: "Wassily Kandinsky",
                role: "Master of Wall Painting",
                color: "border-bauhaus-red",
                contribution:
                  "Abstract art pioneer who taught color theory and analytical drawing. His work on the spiritual in art deeply influenced Bauhaus pedagogy.",
              },
              {
                name: "Paul Klee",
                role: "Master of Bookbinding & Glass",
                color: "border-bauhaus-blue",
                contribution:
                  "Swiss-German painter whose notebooks on form and design theory became foundational texts, exploring the interplay of color, shape, and movement.",
              },
              {
                name: "Marcel Breuer",
                role: "Student, then Master of Furniture",
                color: "border-bauhaus-yellow",
                contribution:
                  "Revolutionized furniture with tubular steel designs like the Wassily Chair. Later became a celebrated architect known for his use of concrete.",
              },
            ].map((master) => (
              <div
                key={master.name}
                className={`border-l-4 ${master.color} p-8 bg-bauhaus-black/[0.03] hover:bg-bauhaus-black/[0.06] transition-colors`}
              >
                <h3 className="text-xl font-bold mb-1">{master.name}</h3>
                <p className="text-xs font-mono tracking-[0.15em] uppercase text-bauhaus-black/50 mb-4">
                  {master.role}
                </p>
                <p className="text-sm leading-relaxed text-bauhaus-black/70">
                  {master.contribution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Iconic Buildings Section */}
      <section id="buildings" className="py-32 px-6 bg-bauhaus-black text-bauhaus-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 bg-bauhaus-red flex items-center justify-center text-white font-mono text-sm">
              04
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Iconic Buildings
            </h2>
          </div>

          <div className="space-y-24">
            {[
              {
                name: "Bauhaus Dessau",
                year: "1925–1926",
                architect: "Walter Gropius",
                location: "Dessau, Germany",
                description:
                  "The school's most iconic structure. Its revolutionary glass curtain wall facade, asymmetric pinwheel plan, and exposed structural elements became a manifesto in concrete, steel, and glass. The building demonstrated every principle the school taught — it was both classroom and curriculum.",
                features: [
                  "Glass curtain wall workshop wing",
                  "Bridge-like administrative block",
                  "Student dormitory with balconies",
                  "UNESCO World Heritage Site since 1996",
                ],
              },
              {
                name: "Fagus Factory",
                year: "1911–1913",
                architect: "Walter Gropius & Adolf Meyer",
                location: "Alfeld, Germany",
                description:
                  "Often considered the first truly modern building — even predating the Bauhaus school itself. Its corner windows without supporting columns and transparent glass facade broke every convention of industrial architecture and pointed toward a radical new aesthetic.",
                features: [
                  "Pioneering glass corner without columns",
                  "Minimal steel frame structure",
                  "UNESCO World Heritage Site since 2011",
                  "Still operating as a shoe last factory",
                ],
              },
              {
                name: "Barcelona Pavilion",
                year: "1929",
                architect: "Ludwig Mies van der Rohe",
                location: "Barcelona, Spain",
                description:
                  "Built for the International Exposition, this pavilion distilled architecture to its essence — flowing space defined by horizontal planes and vertical screens of marble, glass, and chrome. It housed nothing but its own spatial poetry, making emptiness itself the exhibit.",
                features: [
                  "Open floor plan with flowing spaces",
                  "Luxurious marble and onyx walls",
                  "Iconic Barcelona Chair designed for the space",
                  "Demolished in 1930, rebuilt in 1986",
                ],
              },
            ].map((building, i) => (
              <div
                key={building.name}
                className={`grid md:grid-cols-2 gap-12 items-start ${
                  i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="aspect-[4/3] bg-bauhaus-white/5 border border-bauhaus-white/10 flex items-center justify-center relative overflow-hidden">
                    {/* Abstract geometric representation */}
                    <div className="absolute inset-8">
                      {i === 0 && (
                        <>
                          <div className="absolute left-0 top-0 w-3/4 h-full border-2 border-bauhaus-white/20" />
                          <div className="absolute right-0 top-[20%] w-1/2 h-3/5 bg-bauhaus-blue/20" />
                          <div className="absolute left-[10%] bottom-0 w-1/3 h-1/4 bg-bauhaus-red/20" />
                        </>
                      )}
                      {i === 1 && (
                        <>
                          <div className="absolute left-0 top-0 w-full h-full border-2 border-bauhaus-white/20" />
                          <div className="absolute right-0 top-0 w-1/3 h-full bg-bauhaus-yellow/15" />
                          <div className="absolute left-[5%] top-[10%] w-1/4 h-4/5 bg-bauhaus-white/5" />
                        </>
                      )}
                      {i === 2 && (
                        <>
                          <div className="absolute left-0 top-[30%] w-full h-[2px] bg-bauhaus-white/20" />
                          <div className="absolute left-[20%] top-0 w-[2px] h-full bg-bauhaus-white/20" />
                          <div className="absolute left-[20%] top-[30%] w-1/2 h-2/5 bg-bauhaus-yellow/10" />
                          <div className="absolute right-[10%] top-[10%] w-1/5 h-4/5 bg-bauhaus-blue/10" />
                        </>
                      )}
                    </div>
                    <span className="font-mono text-xs text-bauhaus-white/30 tracking-[0.3em] uppercase z-10">
                      {building.name}
                    </span>
                  </div>
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <p className="font-mono text-xs text-bauhaus-yellow tracking-[0.2em] mb-2">
                    {building.year} — {building.location}
                  </p>
                  <h3 className="text-3xl font-bold mb-2">{building.name}</h3>
                  <p className="text-sm font-mono text-bauhaus-white/40 mb-6">
                    {building.architect}
                  </p>
                  <p className="text-bauhaus-white/70 leading-relaxed mb-6">
                    {building.description}
                  </p>
                  <ul className="space-y-2">
                    {building.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-bauhaus-white/50"
                      >
                        <div className="w-2 h-2 bg-bauhaus-red shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section id="legacy" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 bg-bauhaus-blue flex items-center justify-center text-white font-mono text-sm">
              05
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Living Legacy
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-bauhaus-black/70">
                When the Bauhaus closed in 1933, its diaspora of teachers and
                students scattered across the globe — carrying its ideas to
                America, Israel, Japan, and beyond. What began as a small
                German art school became the DNA of modern design.
              </p>
              <p className="text-lg leading-relaxed text-bauhaus-black/70">
                Gropius reshaped architectural education at Harvard. Mies van
                der Rohe transformed Chicago&apos;s skyline. Moholy-Nagy founded the
                New Bauhaus (now IIT Institute of Design). Josef and Anni
                Albers brought Bauhaus color theory and textile innovation to
                Black Mountain College and Yale.
              </p>
              <p className="text-lg leading-relaxed text-bauhaus-black/70">
                Today, the Bauhaus legacy lives in every clean-lined
                building, every sans-serif typeface, every product designed
                with the belief that good design should be accessible to all.
                From Apple&apos;s minimalism to IKEA&apos;s democratic design — the
                Bauhaus ideal endures.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-bauhaus-red/10 p-8">
                <h3 className="font-bold text-lg mb-2">Architecture</h3>
                <p className="text-sm text-bauhaus-black/60 leading-relaxed">
                  The International Style, Brutalism, and contemporary
                  minimalism all trace their roots to Bauhaus principles of
                  honest materials, structural clarity, and functional beauty.
                </p>
              </div>
              <div className="bg-bauhaus-blue/10 p-8">
                <h3 className="font-bold text-lg mb-2">Design & Typography</h3>
                <p className="text-sm text-bauhaus-black/60 leading-relaxed">
                  Herbert Bayer&apos;s Universal typeface anticipated the
                  sans-serif revolution. Bauhaus grid systems and asymmetric
                  layouts became the foundation of modern graphic design.
                </p>
              </div>
              <div className="bg-bauhaus-yellow/10 p-8">
                <h3 className="font-bold text-lg mb-2">Education</h3>
                <p className="text-sm text-bauhaus-black/60 leading-relaxed">
                  The Vorkurs (preliminary course), interdisciplinary
                  workshops, and learning-by-making pedagogy are now standard
                  in design schools worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bauhaus-black text-bauhaus-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 bg-bauhaus-red" />
                <div className="w-6 h-6 rounded-full bg-bauhaus-blue" />
                <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[21px] border-l-transparent border-r-transparent border-b-bauhaus-yellow" />
              </div>
              <p className="text-sm text-bauhaus-white/40 max-w-sm leading-relaxed">
                The Bauhaus was more than a school. It was an idea — that
                design can improve lives, that beauty and utility are not
                opposites, and that the future belongs to those who build it.
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-bauhaus-white/30">
                1919 — forever
              </p>
              <p className="font-mono text-xs tracking-[0.2em] text-bauhaus-white/20 mt-2">
                Form follows function
              </p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-bauhaus-white/10 flex justify-between items-center">
            <div className="flex gap-2">
              <div className="h-1 w-8 bg-bauhaus-red" />
              <div className="h-1 w-8 bg-bauhaus-blue" />
              <div className="h-1 w-8 bg-bauhaus-yellow" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
