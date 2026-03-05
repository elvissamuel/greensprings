import Image from "next/image"
import Link from "next/link"
import { FootballCampForm } from "@/components/football-camp/football-camp-form"

export default function FootballCampPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-maroon-50 via-gray-50 to-forest-50">
      <header className="bg-white border-b border-maroon-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/GSL-Logo.png"
                alt="Greensprings School Logo"
                width={50}
                height={50}
                className="object-contain"
              />
              <div className="hidden sm:block">
                <p className="font-bold text-maroon-800">Greensprings School</p>
                <p className="text-xs text-forest-700">Admissions Portal</p>
              </div>
            </Link>
            <Link
              href="/"
              className="text-sm text-maroon-700 hover:text-maroon-900 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-maroon-100 p-6 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-maroon-900 mb-2">
              Football Camp Registration
            </h1>
            <p className="text-gray-600">
              Please complete the steps below to register your child for the Greensprings
              Football Camp.
            </p>
          </div>

          <FootballCampForm />
        </div>
      </div>
    </div>
  )
}

