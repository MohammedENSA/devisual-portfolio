'use client'

import { services } from '@/data/content'

export default function Services() {
  return (
    <section id="services" className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-width relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-500 font-semibold text-sm tracking-wider uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            From concept to creation, we deliver comprehensive design solutions 
            that bring your vision to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="card hover-lift group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">{service.icon}</span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary-500 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-dark-300 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-dark-400 text-sm">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover arrow */}
              <div className="mt-6 flex items-center text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-semibold">Learn More</span>
                <svg 
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a 
            href="#contact"
            className="btn-primary text-lg px-8 py-4 inline-block"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  )
}
