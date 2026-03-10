"use client"

import { useFormContext } from "react-hook-form"
import { FormField } from "@/components/ui/form-field"

export function ParentEmergencyStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext()

  const fieldErrors = errors as any
  const hasAllergies = watch("hasAllergies") === true
  const takingMedication = watch("takingMedication") === true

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
        <FormField
          label="Does your child have any allergies we need to be aware of?"
          error={fieldErrors?.hasAllergies?.message as string}
        >
          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="hasAllergies"
                checked={hasAllergies}
                onChange={() => setValue("hasAllergies", true, { shouldValidate: true })}
                className="h-4 w-4 text-maroon-700 border-gray-300 focus:ring-maroon-500"
              />
              <span className="text-sm font-medium text-gray-900">Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="hasAllergies"
                checked={!hasAllergies}
                onChange={() => {
                  setValue("hasAllergies", false, { shouldValidate: true })
                  setValue("allergiesDescription", "", { shouldValidate: true })
                }}
                className="h-4 w-4 text-maroon-700 border-gray-300 focus:ring-maroon-500"
              />
              <span className="text-sm font-medium text-gray-900">No</span>
            </label>
          </div>
        </FormField>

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
        <FormField
          label="Is your child taking any medication?"
          error={fieldErrors?.takingMedication?.message as string}
        >
          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="takingMedication"
                checked={takingMedication}
                onChange={() => setValue("takingMedication", true, { shouldValidate: true })}
                className="h-4 w-4 text-maroon-700 border-gray-300 focus:ring-maroon-500"
              />
              <span className="text-sm font-medium text-gray-900">Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="takingMedication"
                checked={!takingMedication}
                onChange={() => {
                  setValue("takingMedication", false, { shouldValidate: true })
                  setValue("medications", "", { shouldValidate: true })
                }}
                className="h-4 w-4 text-maroon-700 border-gray-300 focus:ring-maroon-500"
              />
              <span className="text-sm font-medium text-gray-900">No</span>
            </label>
          </div>
        </FormField>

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
        <p className="text-sm text-gray-600">
          Please provide an emergency contact we can reach quickly during the camp.
        </p>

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

