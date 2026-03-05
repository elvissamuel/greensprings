"use client"

import { useFormContext } from "react-hook-form"
import { FormField } from "@/components/ui/form-field"

export function ConsentAndOptionsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  const fieldErrors = errors as any

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Consent & Registration Options</h2>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <input
            id="confirmParentalResponsibility"
            type="checkbox"
            {...register("confirmParentalResponsibility")}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <div className="flex-1">
            <p className="text-sm text-gray-800">
              By clicking here, you confirm that you have parental responsibility for the child
              named above, and that they are in good health and capable of participating in the
              Football Camp activities.
            </p>
            {fieldErrors?.confirmParentalResponsibility?.message && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors?.confirmParentalResponsibility?.message as string}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <input
            id="confirmIndemnity"
            type="checkbox"
            {...register("confirmIndemnity")}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <div className="flex-1">
            <p className="text-sm text-gray-800">
              By clicking &apos;Agree&apos;, you confirm you have read, understood, and consent to
              the terms of the indemnity form.
            </p>
            {fieldErrors?.confirmIndemnity?.message && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors?.confirmIndemnity?.message as string}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4 space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Additional consent terms</h3>
        <p className="text-sm text-gray-600">
          Please read and agree to each of the following before submitting.
        </p>

        <ConsentCheckbox
          id="consentAssumptionOfRisk"
          register={register}
          error={fieldErrors?.consentAssumptionOfRisk?.message as string}
          title="1. Assumption of risk"
          text="I understand and acknowledge that participation in football and related activities involves inherent risks, including but not limited to physical injury, illness, or other unforeseen incidents. I voluntarily assume all risks associated with my child's participation in the camp."
        />
        <ConsentCheckbox
          id="consentMedical"
          register={register}
          error={fieldErrors?.consentMedical?.message as string}
          title="2. Medical consent"
          text="I authorize the camp organizers, coaches, and staff to seek medical attention for my child in the event of an injury or emergency, including transportation to a medical facility if necessary. I understand that all reasonable efforts will be made to contact me in such an event."
        />
        <ConsentCheckbox
          id="consentLiabilityWaiver"
          register={register}
          error={fieldErrors?.consentLiabilityWaiver?.message as string}
          title="3. Liability waiver"
          text="I agree to release, waive, and hold harmless Greensprings School, its employees, coaches, affiliates, and any associated parties from any claims, liabilities, damages, or losses arising from my child's participation in the camp, except in cases of gross negligence or willful misconduct."
        />
        <ConsentCheckbox
          id="consentCodeOfConduct"
          register={register}
          error={fieldErrors?.consentCodeOfConduct?.message as string}
          title="4. Code of conduct & dismissal policy"
          text="I acknowledge that my child must follow the Code of Conduct set forth by the camp. Failure to adhere to these guidelines may result in disciplinary action, including removal from the camp without a refund."
        />
        <ConsentCheckbox
          id="consentPersonalProperty"
          register={register}
          error={fieldErrors?.consentPersonalProperty?.message as string}
          title="5. Personal property"
          text="I understand that Greensprings School and its affiliates are not responsible for any lost, stolen, or damaged personal belongings during the camp."
        />
        <ConsentCheckbox
          id="consentPhotoMedia"
          register={register}
          error={fieldErrors?.consentPhotoMedia?.message as string}
          title="6. Photo & media consent"
          text="I consent to my child's photographs and videos being taken during camp activities and used for promotional and marketing purposes by Greensprings School."
        />
      </div>

      <FormField
        label="Please select your registration option"
        error={fieldErrors?.registrationOption?.message as string}
        required
      >
        <div className="space-y-2">
          {[
            "Early Bird Offer",
            "Day Camp Base: N420,000",
            "Day Camp Premium: N475,000 (includes post-camp virtual check-ins)",
            "Boarding Camp Base: N475,000",
            "Boarding Camp Premium: N530,000 (includes post-camp virtual check-ins)",
          ].map((option) => (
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
      </FormField>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-sm text-gray-800">
          <input
            type="checkbox"
            {...register("addBusService")}
            className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
          />
          <span>
            Yes, I would like to add the school&apos;s bus service to my child&apos;s football
            camp registration.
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

function ConsentCheckbox({
  id,
  register,
  error,
  title,
  text,
}: {
  id: "consentAssumptionOfRisk" | "consentMedical" | "consentLiabilityWaiver" | "consentCodeOfConduct" | "consentPersonalProperty" | "consentPhotoMedia"
  register: (name: string) => object
  error?: string
  title: string
  text: string
}) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        {...register(id)}
        className="mt-1 h-4 w-4 text-maroon-700 border-gray-300 rounded focus:ring-maroon-500"
      />
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-800 mt-0.5">{text}</p>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    </div>
  )
}

