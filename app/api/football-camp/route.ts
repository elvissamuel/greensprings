import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { footballCampFormSchema } from "@/lib/validations/football-camp-schema"

// Maximum file size: 8MB
const MAX_FILE_SIZE = 8 * 1024 * 1024

// Allowed MIME types
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf", "image/jpg", "image/webp"]

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const dataString = formData.get("data") as string | null

    if (!dataString) {
      return NextResponse.json({ message: "No data provided" }, { status: 400 })
    }

    let parsedData: unknown
    try {
      parsedData = JSON.parse(dataString)
    } catch {
      return NextResponse.json({ message: "Invalid JSON data" }, { status: 400 })
    }

    const validationResult = footballCampFormSchema.safeParse(parsedData)

    if (!validationResult.success) {
      const errors = validationResult.error.errors.map((err) => ({
        path: err.path.join("."),
        message: err.message,
      }))
      console.error("[Football Camp API] Validation errors:", errors)
      return NextResponse.json(
        {
          message: "Validation failed",
          errors,
        },
        { status: 400 },
      )
    }

    const data = validationResult.data

    let paymentProofUrl: string | null = null
    let paymentProofPublicId: string | null = null
    let paymentProofFilename: string | null = null
    let paymentProofMimeType: string | null = null
    let paymentProofSize: number | null = null

    const file = formData.get("paymentProof") as File | null

    if (file) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
          { message: "Invalid file type. Only images and PDFs are allowed." },
          { status: 400 },
        )
      }

      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { message: "File size exceeds 8MB limit for proof of payment." },
          { status: 400 },
        )
      }

      const folder = "football-camp"
      const publicId = `payment_${Date.now()}`

      const uploadResult = await uploadToCloudinary(file, folder, publicId)

      paymentProofUrl = uploadResult.secure_url
      paymentProofPublicId = uploadResult.public_id
      paymentProofFilename = file.name
      paymentProofMimeType = file.type
      paymentProofSize = file.size
    }

    const registration = await prisma.footballCampRegistration.create({
      data: {
        childFullName: data.childFullName,
        childAge: data.childAge,
        childDateOfBirth: new Date(data.childDateOfBirth),
        gender: data.gender,
        nationality: data.nationality,
        currentAddress: data.currentAddress,
        currentSchoolName: data.currentSchoolName,
        jerseySize: data.jerseySize,
        hearAboutCamp: data.hearAboutCamp,
        parentName: data.parentName,
        parentEmail: data.parentEmail,
        parentPhone: data.parentPhone,
        hasAllergies: data.hasAllergies ?? false,
        allergiesDescription: data.allergiesDescription || null,
        takingMedication: data.takingMedication ?? false,
        medications: data.medications || null,
        emergencyContactName: data.emergencyContactName || "",
        emergencyContactRelationship: data.emergencyContactRelationship || "",
        emergencyContactAddress: data.emergencyContactAddress || "",
        emergencyContactPhone: data.emergencyContactPhone || "",
        confirmParentalResponsibility: data.confirmParentalResponsibility,
        confirmIndemnity: data.confirmIndemnity,
        consentAssumptionOfRisk: data.consentAssumptionOfRisk ?? false,
        consentMedical: data.consentMedical ?? false,
        consentLiabilityWaiver: data.consentLiabilityWaiver ?? false,
        consentCodeOfConduct: data.consentCodeOfConduct ?? false,
        consentPersonalProperty: data.consentPersonalProperty ?? false,
        consentPhotoMedia: data.consentPhotoMedia ?? false,
        registrationOption: data.registrationOption,
        addBusService: data.addBusService ?? false,
        paymentProofUrl,
        paymentProofPublicId,
        paymentProofFilename,
        paymentProofMimeType,
        paymentProofSize: paymentProofSize ?? undefined,
      },
    })

    return NextResponse.json(
      {
        success: true,
        registrationId: registration.id,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Football camp registration error:", error)
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to submit registration" },
      { status: 500 },
    )
  }
}

