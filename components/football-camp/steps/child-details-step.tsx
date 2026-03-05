"use client"

import { useFormContext } from "react-hook-form"
import { FormField } from "@/components/ui/form-field"

export function ChildDetailsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  const fieldErrors = errors as any

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Child&apos;s Details</h2>
      <p className="text-sm text-gray-600">
        Please provide accurate information about your child so we can ensure a safe and
        enjoyable camp experience.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Child's Full Name (First and Last Name)"
          error={fieldErrors?.childFullName?.message as string}
          required
        >
          <input
            type="text"
            {...register("childFullName")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>

        <FormField
          label="Child's Age"
          error={fieldErrors?.childAge?.message as string}
          required
        >
          <input
            type="number"
            min={3}
            max={18}
            {...register("childAge", { valueAsNumber: true })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Child's Date of Birth"
          error={fieldErrors?.childDateOfBirth?.message as string}
          required
        >
          <input
            type="date"
            {...register("childDateOfBirth")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          />
        </FormField>

        <FormField label="Gender" error={fieldErrors?.gender?.message as string} required>
          <select
            {...register("gender")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </FormField>
      </div>

      <FormField
        label="Nationality"
        error={fieldErrors?.nationality?.message as string}
        required
      >
        <input
          type="text"
          {...register("nationality")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
        />
      </FormField>

      <FormField
        label="Current Home Address"
        error={fieldErrors?.currentAddress?.message as string}
        required
      >
        <textarea
          {...register("currentAddress")}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
        />
      </FormField>

      <FormField
        label="Child's Current School Name"
        error={fieldErrors?.currentSchoolName?.message as string}
        required
      >
        <input
          type="text"
          {...register("currentSchoolName")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Choose the child's jersey size"
          error={fieldErrors?.jerseySize?.message as string}
          required
        >
          <select
            {...register("jerseySize")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          >
            <option value="">Select jersey size</option>
            <option value="Child-26-28">
              Child - 26-28 (chest size in inches)
            </option>
            <option value="Youth-30-32">
              Youth - 30-32 (chest size in inches)
            </option>
            <option value="Small-34-36">
              Small - 34-36 (chest size in inches)
            </option>
            <option value="Medium-38-40">
              Medium - 38-40 (chest size in inches)
            </option>
            <option value="Large-42-44">
              Large - 42-44 (chest size in inches)
            </option>
            <option value="XL-46-48">
              X Large - 46-48 (chest size in inches)
            </option>
            <option value="2XL-50-52">
              2X Large - 50-52 (chest size in inches)
            </option>
          </select>
        </FormField>

        <FormField
          label="How did you hear about this Football Camp?"
          error={fieldErrors?.hearAboutCamp?.message as string}
          required
        >
          <select
            {...register("hearAboutCamp")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
          >
            <option value="">Select an option</option>
            <option value="Social Media">Social Media</option>
            <option value="Radio">Radio</option>
            <option value="TV">TV</option>
            <option value="Newspaper">Newspaper</option>
            <option value="Flyer">Flyer</option>
            <option value="My School">My School</option>
          </select>
        </FormField>
      </div>
    </div>
  )
}

