import { Link } from 'react-router-dom'
import { generalInquiryUrl } from '../lib/whatsapp'

export default function Home() {
  return (
    <div>
      <section className="text-center py-24 px-6">
        <div className="section-line mx-auto" />
        <h1 className="text-5xl font-bold tracking-tight">
          Vijosh Tech Consults
        </h1>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          We deliver enterprise-grade IT solutions, software development, cybersecurity,
          cloud infrastructure, and custom computer systems for businesses and homes.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link to="/products" className="btn-primary px-8 py-4">
            Explore Computers
          </Link>
          <Link to="/services" className="btn-secondary px-8 py-4">
            See IT Services
          </Link>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          Need help right away?{' '}
          <a
            href={generalInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sky-600"
          >
            Chat with us on WhatsApp
          </a>{' '}
          for fast quotes and support.
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="rounded-[32px] border border-slate-200/60 bg-white/90 p-8 shadow-xl shadow-slate-500/10 dark:border-slate-700/70 dark:bg-slate-900/95">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-sky-600">Featured Service</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">
                Custom PC Builds with Same-Day Consultation
              </h2>
            </div>

            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Link to="/services" className="btn-primary px-7 py-4">
                Build Your System
              </Link>
              <a
                href={generalInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-7 py-4"
              >
                Book a WhatsApp Call
              </a>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
            Every custom system is designed for your workload, fully tested before delivery,
            and backed by a 1-year workmanship warranty. Fast quotes and local delivery are available.
          </p>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 px-10 py-16">
        {[
          'IT Infrastructure',
          'Software Development',
          'Cybersecurity',
          'Cloud Solutions',
          'Data Analytics',
          'Digital Transformation'
        ].map((item) => (
          <div key={item} className="glass p-6 rounded-2xl">
            <h3 className="font-semibold">{item}</h3>
            <p className="text-sm text-gray-500 mt-2">
              Enterprise-grade solutions for modern businesses.
            </p>
          </div>
        ))}
      </section>
    </div>
  )
}
