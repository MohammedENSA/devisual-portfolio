'use client'

import Link from 'next/link'
import { contactInfo } from '@/data/content'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="container-width py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link href="#home" className="inline-block mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl font-display">D</span>
                </div>
                <span className="text-2xl font-display font-bold text-gradient">
                  DEVISUAL
                </span>
              </div>
            </Link>
            <p className="text-dark-300 mt-4 max-w-md">
              Transform your vision into stunning visuals. We create memorable designs 
              that elevate brands and captivate audiences.
            </p>
            <div className="flex space-x-4 mt-6">
              <a 
                href={contactInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-300 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href={contactInfo.social.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-300 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Behance"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                </svg>
              </a>
              <a 
                href={contactInfo.social.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-300 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Dribbble"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 24c6.627 0 12-5.373 12-12s-5.373-12-12-12-12 5.373-12 12 5.373 12 12 12zm0-2c-5.514 0-10-4.486-10-10s4.486-10 10-10 10 4.486 10 10-4.486 10-10 10zm6.546-8.764c-.366-.117-3.311-.997-6.658-.453.844 2.319 1.187 4.211 1.252 4.602 2.434-1.647 3.311-4.004 3.406-4.149zm-4.961 5.252c-.096-.571-.482-2.569-1.408-5.004l-.044.015c-3.706 1.291-5.032 3.858-5.148 4.099 1.112.869 2.511 1.388 4.037 1.388.825 0 1.62-.146 2.363-.419l.2-.079zm-6.892-1.597c.155-.265 2.053-3.387 5.389-4.533l.086-.029c-.261-.586-.546-1.174-.846-1.753-3.318.992-6.537.952-6.824.945-.002.088-.003.176-.003.265 0 1.674.643 3.198 1.695 4.338l.503-.233zm.877-6.372c.293.007 2.908.023 6.063-.804-1.082-1.923-2.25-3.539-2.422-3.775-1.825.866-3.244 2.525-3.816 4.531l.175.048zm4.876-5.099c.184.247 1.378 1.857 2.452 3.813 2.331-.875 3.321-2.203 3.435-2.375-1.154-.938-2.618-1.499-4.218-1.499-.618 0-1.211.087-1.776.253l.107-.192zm3.931 2.688c-.129.186-1.207 1.591-3.624 2.561.215.443.421.895.611 1.35.067.16.133.32.196.479 2.161-.271 4.307.164 4.527.21-.015-1.545-.57-2.965-1.507-4.088l-.203-.512z"/>
                </svg>
              </a>
              <a 
                href={contactInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-300 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-dark-300 hover:text-primary-500 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-dark-300 hover:text-primary-500 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="text-dark-300 hover:text-primary-500 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-dark-300 hover:text-primary-500 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-dark-300 hover:text-primary-500 transition-colors flex items-center space-x-2"
                >
                  <span>✉</span>
                  <span className="text-sm">{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <a 
                  href={`https://wa.me/${contactInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-300 hover:text-primary-500 transition-colors flex items-center space-x-2"
                >
                  <span>📱</span>
                  <span className="text-sm">WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-400 text-sm">
            © {currentYear} DEVISUAL. All rights reserved.
          </p>
          <p className="text-dark-400 text-sm mt-4 md:mt-0">
            Crafted with <span className="text-primary-500">♥</span> and creativity
          </p>
        </div>
      </div>
    </footer>
  )
}
