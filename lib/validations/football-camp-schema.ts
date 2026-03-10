import { z } from "zod"

export const footballCampFormSchema = z.object({
  childFullName: z.string().min(1, "Child's full name is required").max(200),
  childAge: z
    .number({
      required_error: "Child's age is required",
      invalid_type_error: "Child's age must be a number",
    })
    .int("Age must be a whole number")
    .min(3, "Minimum age is 3")
    .max(18, "Maximum age is 18"),
  childDateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine(
      (date) => {
        const d = new Date(date)
        return !isNaN(d.getTime())
      },
      { message: "Invalid date format" },
    ),
  gender: z.string().min(1, "Gender is required"),
  nationality: z.string().min(1, "Nationality is required").max(100),
  currentAddress: z.string().min(1, "Current home address is required").max(500),
  currentSchoolName: z.string().min(1, "Current school name is required").max(200),
  jerseySize: z.string().min(1, "Jersey size is required"),
  hearAboutCamp: z.string().min(1, "Please tell us how you heard about the camp"),

  parentName: z.string().min(1, "Parent/Guardian name is required").max(200),
  parentEmail: z.string().email("Invalid email address").max(255),
  parentPhone: z.string().min(1, "Parent/Guardian phone number is required").max(50),

  hasAllergies: z.boolean().default(false),
  allergiesDescription: z.string().max(1000).optional().or(z.literal("")),
  takingMedication: z.boolean().default(false),
  medications: z.string().max(1000).optional().or(z.literal("")),

  emergencyContactName: z
    .string()
    .min(1, "Emergency contact name is required")
    .max(200),
  emergencyContactRelationship: z
    .string()
    .min(1, "Relationship to child is required")
    .max(100),
  emergencyContactAddress: z
    .string()
    .min(1, "Emergency contact address is required")
    .max(500),
  emergencyContactPhone: z
    .string()
    .min(1, "Emergency contact phone number is required")
    .max(50),

  confirmParentalResponsibility: z.boolean().refine((val) => val === true, {
    message:
      "You must confirm you have parental responsibility and that the child is fit to participate.",
  }),
  confirmIndemnity: z.boolean().refine((val) => val === true, {
    message: "You must agree to the indemnity terms.",
  }),
  consentAssumptionOfRisk: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Assumption of Risk.",
  }),
  consentMedical: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Medical Consent.",
  }),
  consentLiabilityWaiver: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Liability Waiver.",
  }),
  consentCodeOfConduct: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Code of Conduct & Dismissal Policy.",
  }),
  consentPersonalProperty: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Personal Property terms.",
  }),
  consentPhotoMedia: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Photo & Media Consent.",
  }),

  registrationOption: z.string().min(1, "Please select a registration option"),
  addBusService: z.boolean().default(false),
})

export type FootballCampFormData = z.infer<typeof footballCampFormSchema>

