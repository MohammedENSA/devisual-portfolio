'use client'

import { useState } from 'react'
import { projects } from '@/data/content'
import Image from 'next/image'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  
  const categories = ['All', 'Branding', 'Logo Design', 'Social Media', 'Print Design', 'UI/UX Design']
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      
      <div className="container-width relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary-500 font-semibold text-sm tracking-wider uppercase mb-4 block">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Explore our portfolio of creative projects that showcase our 
            commitment to excellence and innovation.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                filter === category
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="aspect-[4/3] relative overflow-hidden bg-dark-800">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Category Badge */}
                  <span className="inline-block bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 w-fit">
                    {project.category}
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-display font-bold mb-2 text-white">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-dark-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {project.description}
                  </p>

                  {/* View Project Link */}
                  <div className="flex items-center text-primary-400 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                    <span className="text-sm font-semibold">View Project</span>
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
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {filteredProjects.length > 0 && (
          <div className="text-center mt-12">
            <button className="btn-outline text-lg px-8 py-4">
              Load More Projects
            </button>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-dark-400 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
