'use client'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated gradient orbs */}
      <div className="gradient-orb animated-gradient w-96 h-96 bg-primary-500 top-20 -left-48" />
      <div className="gradient-orb animated-gradient w-80 h-80 bg-primary-600 bottom-20 -right-40" 
           style={{ animationDelay: '2s' }} />
      
      <div className="container-width relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-dark-800 border border-dark-700 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            <span className="text-sm text-dark-200">Creative Design Agency</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 animate-slide-up">
            We Transform{' '}
            <span className="text-gradient">Ideas</span>
            <br />
            Into Visual{' '}
            <span className="text-gradient">Magic</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-dark-300 mb-12 max-w-3xl mx-auto animate-slide-up" 
             style={{ animationDelay: '0.2s' }}>
            Elevate your brand with stunning design that captivates, 
            engages, and converts. From logos to full brand identities.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" 
               style={{ animationDelay: '0.4s' }}>
            <a 
              href="#contact"
              className="btn-primary text-lg px-8 py-4"
            >
              Start Your Project
            </a>
            <a 
              href="#portfolio"
              className="btn-outline text-lg px-8 py-4"
            >
              View Our Work
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in" 
               style={{ animationDelay: '0.6s' }}>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-gradient mb-2">500+</div>
              <div className="text-dark-400 text-sm">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-gradient mb-2">200+</div>
              <div className="text-dark-400 text-sm">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-gradient mb-2">98%</div>
              <div className="text-dark-400 text-sm">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-gradient mb-2">5+</div>
              <div className="text-dark-400 text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-dark-600 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-primary-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
