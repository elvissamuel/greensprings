"use client"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { AdminHeader } from "@/components/admin/admin-header"
import { useParams } from "next/navigation"

type FootballCampRegistrationWithConsent = Awaited<
  ReturnType<typeof prisma.footballCampRegistration.findUnique>
> & {
  consentAssumptionOfRisk?: boolean
  consentMedical?: boolean
  consentLiabilityWaiver?: boolean
  consentCodeOfConduct?: boolean
  consentPersonalProperty?: boolean
  consentPhotoMedia?: boolean
}

type Props = {
  params: {
    id?: string
  }
  searchParams: {
    id?: string
  }
}

export default async function AdminFootballCampRegistrationDetailsPage({
  searchParams,
}: Props) {

  const id = useParams().id as string

  if (!id) {  
    return (
      <div>
        <AdminHeader />
        <div>
          User Id was not found: {id}
        </div>
      </div>
    )
  }

  const registration = await prisma.footballCampRegistration.findUnique({
    where: { id },
  })

  if (!registration) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        <div className="p-6">
          <div className="max-w-3xl mx-auto">
            <a
              href="/admin/football-camp"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Football Camp Registrations
            </a>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h1 className="text-xl font-semibold text-gray-900 mb-2">
                Registration not found
              </h1>
              <p className="text-sm text-gray-700 mb-2">
                We could not find a football camp registration with ID:
              </p>
              <p className="font-mono text-sm text-gray-900 bg-gray-100 px-3 py-2 rounded">
                {id}
              </p>
              <p className="text-xs text-gray-500 mt-3">
                If you just created this registration, try refreshing the list page and
                opening it again.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />

      <div className="p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <a
                href="/admin/football-camp"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors mb-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Football Camp Registrations
              </a>
              <h1 className="text-2xl font-bold text-gray-900">Football Camp Registration</h1>
              <p className="text-gray-600 mt-1">
                Detailed information for {registration.childFullName}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
              <h2 className="text-lg font-semibold text-gray-900">Child Details</h2>
              <DetailItem label="Child's Full Name" value={registration.childFullName} />
              <DetailItem label="Age" value={registration.childAge} />
              <DetailItem
                label="Date of Birth"
                value={new Date(registration.childDateOfBirth).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              />
              <DetailItem label="Gender" value={registration.gender} />
              <DetailItem label="Nationality" value={registration.nationality} />
              <DetailItem label="Current School" value={registration.currentSchoolName} />
              <DetailItem label="Jersey Size" value={registration.jerseySize} />
              <DetailItem label="How They Heard About Camp" value={registration.hearAboutCamp} />
            </section>

            <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
              <h2 className="text-lg font-semibold text-gray-900">Parent / Guardian</h2>
              <DetailItem label="Name" value={registration.parentName} />
              <DetailItem label="Email" value={registration.parentEmail} />
              <DetailItem label="Phone" value={registration.parentPhone} />
              <DetailItem label="Home Address" value={registration.currentAddress} />
            </section>

            <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
              <h2 className="text-lg font-semibold text-gray-900">Medical & Emergency</h2>
              <DetailItem
                label="Has Allergies"
                value={registration.hasAllergies ? "Yes" : "No"}
              />
              {registration.allergiesDescription && (
                <DetailItem
                  label="Allergies Description"
                  value={registration.allergiesDescription}
                />
              )}
              <DetailItem
                label="Taking Medication"
                value={registration.takingMedication ? "Yes" : "No"}
              />
              {registration.medications && (
                <DetailItem label="Medications" value={registration.medications} />
              )}
              <hr className="my-3" />
              <DetailItem
                label="Emergency Contact Name"
                value={registration.emergencyContactName}
              />
              <DetailItem
                label="Relationship to Child"
                value={registration.emergencyContactRelationship}
              />
              <DetailItem
                label="Emergency Contact Phone"
                value={registration.emergencyContactPhone}
              />
              <DetailItem
                label="Emergency Contact Address"
                value={registration.emergencyContactAddress}
              />
            </section>

            <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
              <h2 className="text-lg font-semibold text-gray-900">Consent & Registration</h2>
              <DetailItem
                label="Parental Responsibility Confirmed"
                value={registration.confirmParentalResponsibility ? "Yes" : "No"}
              />
              <DetailItem
                label="Indemnity Agreed"
                value={registration.confirmIndemnity ? "Yes" : "No"}
              />
              <DetailItem
                label="1. Assumption of Risk"
                value={(registration as FootballCampRegistrationWithConsent).consentAssumptionOfRisk ? "Yes" : "No"}
              />
              <DetailItem
                label="2. Medical Consent"
                value={(registration as FootballCampRegistrationWithConsent).consentMedical ? "Yes" : "No"}
              />
              <DetailItem
                label="3. Liability Waiver"
                value={(registration as FootballCampRegistrationWithConsent).consentLiabilityWaiver ? "Yes" : "No"}
              />
              <DetailItem
                label="4. Code of Conduct & Dismissal Policy"
                value={(registration as FootballCampRegistrationWithConsent).consentCodeOfConduct ? "Yes" : "No"}
              />
              <DetailItem
                label="5. Personal Property"
                value={(registration as FootballCampRegistrationWithConsent).consentPersonalProperty ? "Yes" : "No"}
              />
              <DetailItem
                label="6. Photo & Media Consent"
                value={(registration as FootballCampRegistrationWithConsent).consentPhotoMedia ? "Yes" : "No"}
              />
              <DetailItem
                label="Registration Option"
                value={registration.registrationOption}
              />
              <DetailItem
                label="Bus Service"
                value={registration.addBusService ? "Yes" : "No"}
              />
              <DetailItem
                label="Submitted At"
                value={new Date(registration.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              />
              <div className="mt-3">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Proof of Payment (if uploaded)
                </p>
                {registration.paymentProofUrl ? (
                  <a
                    href={registration.paymentProofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-maroon-700 hover:text-maroon-900 underline"
                  >
                    View uploaded file
                  </a>
                ) : (
                  <p className="text-sm text-gray-500">No file uploaded.</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailItem({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-sm text-gray-900 mt-0.5 whitespace-pre-wrap break-words">
        {value || <span className="text-gray-400">N/A</span>}
      </p>
    </div>
  )
}

