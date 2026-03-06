"use client"

import { useFormContext } from "react-hook-form"
import { FormField } from "@/components/ui/form-field"

const CONSENT_TERMS = [
  "By clicking here, you confirm that you have parental responsibility for the child named above, and that they are in good health and capable of participating in the Football Camp activities.",
  "By clicking 'Agree', you confirm you have read, understood, and consent to the terms of the indemnity form.",
  "1. ASSUMPTION OF RISK — I understand and acknowledge that participation in football and related activities involves inherent risks, including but not limited to physical injury, illness, or other unforeseen incidents. I voluntarily assume all risks associated with my child's participation in the camp.",
  "2. MEDICAL CONSENT — I authorize the camp organizers, coaches, and staff to seek medical attention for my child in the event of an injury or emergency, including transportation to a medical facility if necessary. I understand that all reasonable efforts will be made to contact me in such an event.",
  "3. LIABILITY WAIVER — I agree to release, waive, and hold harmless Greensprings School, its employees, coaches, affiliates, and any associated parties from any claims, liabilities, damages, or losses arising from my child's participation in the camp, except in cases of gross negligence or willful misconduct.",
  "4. CODE OF CONDUCT & DISMISSAL POLICY — I acknowledge that my child must follow the Code of Conduct set forth by the camp. Failure to adhere to these guidelines may result in disciplinary action, including removal from the camp without a refund.",
  "5. PERSONAL PROPERTY — I understand that Greensprings School and its affiliates are not responsible for any lost, stolen, or damaged personal belongings during the camp.",
  "6. PHOTO & MEDIA CONSENT — I consent to my child's photographs and videos being taken during camp activities and used for promotional and marketing purposes by Greensprings School.",
]

const REGISTRATION_OPTIONS = [
  "Day Camp Base: N420,000",
  "Day Camp Premium: N475,000 (includes post-camp virtual check-ins)",
  "Boarding Camp Base: N475,000",
  "Boarding Camp Premium: N530,000 (includes post-camp virtual check-ins)",
]

const DEFAULT_REGISTRATION_OPTION = "Early Bird Offer"

export function ConsentAndOptionsStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext()

  const fieldErrors = errors as any
  const allConsentChecked = watch("confirmParentalResponsibility")

  const handleConsentChange = (checked: boolean) => {
    setValue("confirmParentalResponsibility", checked, { shouldValidate: true })
    setValue("confirmIndemnity", checked, { shouldValidate: true })
    setValue("consentAssumptionOfRisk", checked, { shouldValidate: true })
    setValue("consentMedical", checked, { shouldValidate: true })
    setValue("consentLiabilityWaiver", checked, { shouldValidate: true })
    setValue("consentCodeOfConduct", checked, { shouldValidate: true })
    setValue("consentPersonalProperty", checked, { shouldValidate: true })
    setValue("consentPhotoMedia", checked, { shouldValidate: true })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Consent & Registration Options</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Consent terms</h3>
        <div className="max-h-64 overflow-y-auto rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800">
          <ul className="list-inside space-y-3">
            {CONSENT_TERMS.map((term, i) => (
              <li key={i}>{term}</li>
            ))}
          </ul>
        </div>
        <div className="flex items-start gap-3">
          <input
            id="agreeToAllConsent"
            type="checkbox"
            checked={!!allConsentChecked}
            onChange={(e) => handleConsentChange(e.target.checked)}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <div className="flex-1">
            <label htmlFor="agreeToAllConsent" className="text-sm font-medium text-gray-900 cursor-pointer">
              I have read, understood, and agree to all of the consent terms above.
            </label>
            {(fieldErrors?.confirmParentalResponsibility?.message ||
              fieldErrors?.confirmIndemnity?.message ||
              fieldErrors?.consentAssumptionOfRisk?.message) && (
              <p className="mt-1 text-sm text-red-600">
                You must agree to all consent terms to continue.
              </p>
            )}
          </div>
        </div>
      </div>

      <FormField
        label="Registration option"
        error={fieldErrors?.registrationOption?.message as string}
        required
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-700 rounded-md bg-gray-100 px-3 py-2">
            <span className="font-medium">Default:</span> {DEFAULT_REGISTRATION_OPTION}
          </p>
          <p className="text-xs text-gray-600">
            Or choose a different option below:
          </p>
          <div className="space-y-2">
            {REGISTRATION_OPTIONS.map((option) => (
              <label key={option} className="flex items-start gap-3 text-sm text-gray-800">
                <input
                  type="radio"
                  value={option}
                  {...register("registrationOption")}
                  className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 focus:ring-maroon-500"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>
      </FormField>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-sm text-gray-800 cursor-pointer">
          <input
            type="checkbox"
            {...register("addBusService")}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <span>
            Yes, I would like to add the school&apos;s bus service to my child&apos;s football
            camp registration. <strong className="text-gray-900">Bus fee: ₦40,000</strong>
          </span>
        </label>
        <p className="text-xs text-gray-500">
          Leave unchecked if you will provide your own transport.
        </p>
      </div>

      <div className="border-t border-gray-200 pt-4 space-y-3 text-sm text-gray-800">
        <p className="font-semibold text-gray-900">
          Payment Details (Please make payment into the account below and upload proof of
          payment):
        </p>
        <ul className="space-y-1">
          <li>Greensprings Educational Services Ltd</li>
          <li>Account Number: 0113539481</li>
          <li>Account Type: Special Account</li>
          <li>Bank: Union Bank</li>
        </ul>
        <p>
          Please include your child&apos;s name and selected registration offer in the
          transaction narration.
        </p>
        <p>
          You can also send proof of payment to{" "}
          <span className="font-medium">+2348175401881 (WhatsApp)</span> or{" "}
          <span className="font-medium">campaign@greenspringsschool.com</span> for enquiries.
        </p>
      </div>

      <FormField label="Upload Proof of Payment (optional)">
        <input
          id="paymentProof"
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-maroon-50 file:text-maroon-800 hover:file:bg-maroon-100"
        />
      </FormField>
    </div>
  )
}

