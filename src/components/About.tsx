'use client'

import { teamValues } from '@/data/content'

export default function About() {
  return (
    <section id="about" className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-width relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-500 font-semibold text-sm tracking-wider uppercase mb-4 block">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Who We <span className="text-gradient">Are</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Story */}
          <div>
            <h3 className="text-3xl font-display font-bold mb-6">
              Creating Visual Experiences That Matter
            </h3>
            <div className="space-y-4 text-dark-300 text-lg">
              <p>
                At DEVISUAL, we believe that great design is more than aesthetics—it's 
                about creating meaningful connections between brands and their audiences. 
                Since our inception, we've been on a mission to transform ideas into 
                visual masterpieces.
              </p>
              <p>
                Our team of passionate designers, strategists, and creatives work 
                collaboratively to bring your vision to life. We don't just create 
                designs; we craft experiences that resonate, engage, and inspire action.
              </p>
              <p>
                Every project is an opportunity to push creative boundaries and deliver 
                solutions that exceed expectations. Whether you're a startup looking 
                to establish your identity or an established brand seeking a refresh, 
                we're here to make it happen.
              </p>
            </div>
          </div>

          {/* Right Column - Image Placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/10 border border-primary-500/20 flex items-center justify-center overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-20 h-20 border-2 border-primary-500/30 rounded-full" />
                <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-primary-500/20 rounded-full" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-40 h-40 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center rotate-12 shadow-2xl shadow-primary-500/50">
                    <span className="text-white font-display font-bold text-6xl -rotate-12">D</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-br from-primary-500/10 to-primary-600/5 border border-primary-500/20 rounded-2xl p-8 md:p-12 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-display font-bold mb-4">Our Mission</h3>
            <p className="text-dark-200 text-lg">
              To empower brands with exceptional design that not only looks beautiful 
              but drives real business results. We're committed to delivering creative 
              excellence while building lasting partnerships with our clients.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div>
          <h3 className="text-3xl font-display font-bold text-center mb-12">
            Our <span className="text-gradient">Values</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamValues.map((value, index) => (
              <div
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">
                    {index === 0 ? '✨' : index === 1 ? '🤝' : index === 2 ? '🚀' : '⭐'}
                  </span>
                </div>
                <h4 className="font-display font-bold text-xl mb-3 group-hover:text-primary-500 transition-colors">
                  {value.title}
                </h4>
                <p className="text-dark-400 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
