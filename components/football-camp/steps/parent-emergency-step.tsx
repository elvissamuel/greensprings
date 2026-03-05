"use client"

import { useFormContext } from "react-hook-form"
import { FormField } from "@/components/ui/form-field"

export function ParentEmergencyStep() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext()

  const fieldErrors = errors as any
  const hasAllergies = watch("hasAllergies")
  const takingMedication = watch("takingMedication")

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Parent & Emergency Details</h2>
      <p className="text-sm text-gray-600">
        These details help us contact you quickly and respond appropriately in case of an
        emergency.
      </p>

      <FormField
        label="Parent/Guardian's Name"
        error={fieldErrors?.parentName?.message as string}
        required
      >
        <input
          type="text"
          {...register("parentName")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Parent/Guardian's Email Address"
          error={fieldErrors?.parentEmail?.message as string}
          required
        >
          <input
            type="email"
            {...register("parentEmail")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>

        <FormField
          label="Parent/Guardian's Phone Number"
          error={fieldErrors?.parentPhone?.message as string}
          required
        >
          <input
            type="tel"
            {...register("parentPhone")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <input
            id="hasAllergies"
            type="checkbox"
            {...register("hasAllergies")}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <div className="flex-1">
            <label htmlFor="hasAllergies" className="text-sm font-medium text-gray-900">
              Does your child have any allergies we need to be aware of?
            </label>
          </div>
        </div>

        {hasAllergies && (
          <FormField
            label="Please list any allergies"
            error={fieldErrors?.allergiesDescription?.message as string}
          >
            <textarea
              {...register("allergiesDescription")}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
            />
          </FormField>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <input
            id="takingMedication"
            type="checkbox"
            {...register("takingMedication")}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <div className="flex-1">
            <label
              htmlFor="takingMedication"
              className="text-sm font-medium text-gray-900"
            >
              Is your child taking any medication?
            </label>
          </div>
        </div>

        {takingMedication && (
          <FormField
            label="Please list all medications"
            error={fieldErrors?.medications?.message as string}
          >
            <textarea
              {...register("medications")}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
            />
          </FormField>
        )}
      </div>

      <div className="border-t border-gray-200 pt-4 space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Emergency Contact</h3>

        <FormField
          label="Emergency Contact Name (if different from Parent/Guardian)"
          error={fieldErrors?.emergencyContactName?.message as string}
          required
        >
          <input
            type="text"
            {...register("emergencyContactName")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Relationship to Child"
            error={fieldErrors?.emergencyContactRelationship?.message as string}
            required
          >
            <input
              type="text"
              {...register("emergencyContactRelationship")}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
            />
          </FormField>

          <FormField
            label="Phone Number of the Emergency Contact"
            error={fieldErrors?.emergencyContactPhone?.message as string}
            required
          >
            <input
              type="tel"
              {...register("emergencyContactPhone")}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
            />
          </FormField>
        </div>

        <FormField
          label="Home Address of the Emergency Contact"
          error={fieldErrors?.emergencyContactAddress?.message as string}
          required
        >
          <textarea
            {...register("emergencyContactAddress")}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>
      </div>
    </div>
  )
}

