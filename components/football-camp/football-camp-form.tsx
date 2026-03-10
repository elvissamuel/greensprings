"use client"

import { useState } from "react"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  footballCampFormSchema,
  type FootballCampFormData,
} from "@/lib/validations/football-camp-schema"
import { ChildDetailsStep } from "./steps/child-details-step"
import { ParentEmergencyStep } from "./steps/parent-emergency-step"
import { ConsentAndOptionsStep } from "./steps/consent-options-step"

const STEPS = ["Child Details", "Parent & Emergency", "Consent & Options"]

export function FootballCampForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionSuccess, setSubmissionSuccess] = useState(false)

  const methods = useForm<FootballCampFormData>({
    resolver: zodResolver(footballCampFormSchema),
    mode: "onBlur",
    defaultValues: {
      childFullName: "",
      childAge: undefined as unknown as number,
      childDateOfBirth: "",
      gender: "",
      nationality: "Nigerian",
      currentAddress: "",
      currentSchoolName: "",
      jerseySize: "",
      hearAboutCamp: "",
      parentName: "",
      parentEmail: "",
      parentPhone: "",
      hasAllergies: false,
      allergiesDescription: "",
      takingMedication: false,
      medications: "",
      emergencyContactName: "",
      emergencyContactRelationship: "",
      emergencyContactAddress: "",
      emergencyContactPhone: "",
      confirmParentalResponsibility: false,
      confirmIndemnity: false,
      consentAssumptionOfRisk: false,
      consentMedical: false,
      consentLiabilityWaiver: false,
      consentCodeOfConduct: false,
      consentPersonalProperty: false,
      consentPhotoMedia: false,
      registrationOption: "",
      addBusService: false,
    },
  })

  const nextStep = async () => {
    // Trigger validation for current step only
    let fieldsToValidate: (keyof FootballCampFormData)[] = []
    if (currentStep === 0) {
      fieldsToValidate = [
        "childFullName",
        "childAge",
        "childDateOfBirth",
        "gender",
        "nationality",
        "currentAddress",
        "currentSchoolName",
        "jerseySize",
        "hearAboutCamp",
      ]
    } else if (currentStep === 1) {
      fieldsToValidate = [
        "parentName",
        "parentEmail",
        "parentPhone",
        "hasAllergies",
        "allergiesDescription",
        "takingMedication",
        "medications",
        "emergencyContactName",
        "emergencyContactRelationship",
        "emergencyContactAddress",
        "emergencyContactPhone",
      ]
    } else if (currentStep === 2) {
      fieldsToValidate = [
        "confirmParentalResponsibility",
        "confirmIndemnity",
        "consentAssumptionOfRisk",
        "consentMedical",
        "consentLiabilityWaiver",
        "consentCodeOfConduct",
        "consentPersonalProperty",
        "consentPhotoMedia",
        "registrationOption",
      ]
    }

    const isValid = await methods.trigger(fieldsToValidate as any, {
      shouldFocus: true,
    })

    if (!isValid) return

    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1))
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const onSubmit = async (data: FootballCampFormData) => {
    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append("data", JSON.stringify(data))

      const paymentFileInput = (
        document.getElementById("paymentProof") as HTMLInputElement | null
      )?.files?.[0]

      if (paymentFileInput) {
        formData.append("paymentProof", paymentFileInput)
      }

      const response = await fetch("/api/football-camp", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const error = await response.json().catch(() => null)
        throw new Error(error?.message || "Failed to submit registration.")
      }

      setSubmissionSuccess(true)
      methods.reset()
      setCurrentStep(0)
    } catch (error) {
      console.error("Football camp submission error:", error)
      alert(
        error instanceof Error
          ? error.message
          : "Failed to submit registration. Please try again.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submissionSuccess) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-green-200 p-8 max-w-3xl mx-auto text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <span className="text-2xl text-green-600">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration complete</h2>
        <p className="text-sm text-gray-700 mb-6">
          Thank you for your registration, do remember the Early Bird ticket closes on 16th of
          March.
        </p>
        <button
          type="button"
          onClick={() => {
            methods.reset()
            setCurrentStep(0)
            setSubmissionSuccess(false)
          }}
          className="inline-flex items-center justify-center rounded-lg bg-maroon-800 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-maroon-900"
        >
          Back to Form
        </button>
      </div>
    )
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-4 lg:sticky lg:top-6">
              <h2 className="text-lg font-semibold text-maroon-900 mb-4">
                Registration Progress
              </h2>
              <ol className="space-y-3 text-sm">
                {STEPS.map((label, index) => (
                  <li key={label} className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                        index === currentStep
                          ? "bg-maroon-800 text-white"
                          : index < currentStep
                            ? "bg-forest-600 text-white"
                            : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span
                      className={
                        index === currentStep
                          ? "font-semibold text-maroon-900"
                          : "text-gray-600"
                      }
                    >
                      {label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              {currentStep === 0 && <ChildDetailsStep />}
              {currentStep === 1 && <ParentEmergencyStep />}
              {currentStep === 2 && <ConsentAndOptionsStep />}
            </div>

            <div className="flex justify-between">
              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Previous
                </button>
              )}

              {currentStep < STEPS.length - 1 && (
                <button
                  type="button"
                  onClick={nextStep}
                  className="ml-auto px-6 py-3 bg-maroon-800 text-white rounded-lg hover:bg-maroon-900 font-medium"
                >
                  Next
                </button>
              )}

              {currentStep === STEPS.length - 1 && (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="ml-auto px-8 py-3 bg-maroon-800 text-white rounded-lg hover:bg-maroon-900 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit Registration"}
                </button>
              )}
            </div>

          </div>
        </div>
      </form>
    </FormProvider>
  )
}

