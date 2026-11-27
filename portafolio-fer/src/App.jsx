// Puedes importar imágenes de prueba o dejar rutas vacías por ahora
// import perfilImg from './assets/perfil.jpg'
// import kornImg from './assets/korn.jpg'

function App() {
  return (
    <div className="min-h-screen">
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full top-0 z-50 bg-[#121212]/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-widest text-white">
            FERNANDA<span className="text-orange-500">.</span>
          </span>
          <ul className="hidden md:flex gap-6 text-sm font-medium text-neutral-400">
            <li><a href="#sobre-mi" className="hover:text-white transition-colors">Sobre mí</a></li>
            <li><a href="#proyectos" className="hover:text-white transition-colors">Proyectos</a></li>
            <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
          </ul>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        {/* Un gradiente de fondo sutil */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-600/20 blur-[120px] rounded-full -z-10"></div>
        
        <h1 className="text-5xl md:text-7xl mb-6 animate-fade-in">
          Arte que cobra <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">vida</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-10 animate-fade-in delay-100">
          Portafolio de ilustración, animación digital y stopmotion por Fernanda Vázquez.
        </p>
        <a 
          href="#proyectos" 
          className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition-all animate-fade-in delay-200"
        >
          Ver Proyectos
        </a>
      </section>

      {/* --- SOBRE MÍ --- */}
      <section id="sobre-mi" className="py-24 px-6 bg-neutral-900/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          {/* Placeholder para la foto de perfil */}
          <div className="w-64 h-64 md:w-80 md:h-80 bg-neutral-800 rounded-2xl flex-shrink-0 border border-neutral-700 flex items-center justify-center overflow-hidden relative group">
            <span className="text-neutral-500 group-hover:scale-110 transition-transform">Foto de Perfil</span>
            {/* Cuando tengas la foto, reemplaza el span por:
            <img src={perfilImg} alt="Fernanda Vázquez" className="w-full h-full object-cover" /> */}
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl mb-6">Sobre mí</h2>
            <p className="text-neutral-400 text-lg leading-relaxed mb-6">
              Soy estudiante de Artes y Animación Digital con un enfoque creativo orientado a la exploración visual, la innovación y la conexión humana.
            </p>
            <p className="text-neutral-400 text-lg leading-relaxed mb-8">
              Me caracterizo por mi curiosidad, iniciativa y compromiso con el aprendizaje continuo, así como por mi interés en colaborar en proyectos que integren creatividad, experimentación y propósito.
            </p>
            {/* Herramientas / Software */}
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              {['Illustrator', 'Photoshop', 'After Effects', 'Procreate', 'Blender'].map((tool) => (
                <span key={tool} className="px-4 py-2 bg-neutral-800 rounded-full text-neutral-300">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- PROYECTOS --- */}
      <section id="proyectos" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-16">Proyectos Destacados</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Proyecto 1: Korn */}
          <article className="group cursor-pointer">
            <div className="w-full aspect-video bg-neutral-800 rounded-2xl overflow-hidden mb-4 border border-neutral-800 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-full h-full flex items-center justify-center text-neutral-600 group-hover:scale-105 transition-transform duration-500">
                Imagen Korn
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold mb-1">Inner</h3>
                <p className="text-neutral-400">Korn 30 Anniversary - Ilustración Digital</p>
              </div>
              <span className="text-sm border border-neutral-700 px-3 py-1 rounded-full text-neutral-400">2024</span>
            </div>
          </article>

          {/* Proyecto 2: Stopmotion */}
          <article className="group cursor-pointer">
            <div className="w-full aspect-video bg-neutral-800 rounded-2xl overflow-hidden mb-4 border border-neutral-800 relative">
               <div className="w-full h-full flex items-center justify-center text-neutral-600 group-hover:scale-105 transition-transform duration-500">
                Imagen ¡Qué Genio!
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold mb-1">¡Qué Genio!</h3>
                <p className="text-neutral-400">Cortometraje Stopmotion</p>
              </div>
              <span className="text-sm border border-neutral-700 px-3 py-1 rounded-full text-neutral-400">2024</span>
            </div>
          </article>

          {/* Proyecto 3: EDUCA */}
          <article className="group cursor-pointer md:col-span-2">
            <div className="w-full h-64 md:h-96 bg-neutral-800 rounded-2xl overflow-hidden mb-4 border border-neutral-800 relative">
               <div className="w-full h-full flex items-center justify-center text-neutral-600 group-hover:scale-105 transition-transform duration-500">
                Imagen Mascota EDUCA
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold mb-1">Mascota EDUCA</h3>
                <p className="text-neutral-400">Diseño de personaje para campaña #ApadrinaUnNiño</p>
              </div>
              <span className="text-sm border border-neutral-700 px-3 py-1 rounded-full text-neutral-400">2025</span>
            </div>
          </article>

        </div>
      </section>

      {/* --- CONTACTO / FOOTER --- */}
      <footer id="contacto" className="bg-black py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl mb-6">¿Trabajamos juntos?</h2>
        <p className="text-neutral-400 mb-8 max-w-md mx-auto">
          Estoy disponible para proyectos freelance, colaboraciones y oportunidades de animación.
        </p>
        <a href="mailto:ferchivazquez28@gmail.com" className="text-xl md:text-2xl font-bold text-white hover:text-orange-500 transition-colors underline decoration-neutral-700 underline-offset-8">
          ferchivazquez28@gmail.com
        </a>
        
        <div className="mt-16 text-sm text-neutral-600 flex flex-col md:flex-row justify-center items-center gap-4">
          <p>© {new Date().getFullYear()} Fernanda Vázquez. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App