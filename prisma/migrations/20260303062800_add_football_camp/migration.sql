-- AlterTable
-- ALTER TABLE "Parent" ADD COLUMN     "relationshipToStudent" TEXT;

-- CreateTable
CREATE TABLE "FootballCampRegistration" (
    "id" TEXT NOT NULL,
    "childFullName" TEXT NOT NULL,
    "childAge" INTEGER NOT NULL,
    "childDateOfBirth" TIMESTAMP(3) NOT NULL,
    "gender" TEXT NOT NULL,
    "nationality" TEXT NOT NULL,
    "currentAddress" TEXT NOT NULL,
    "currentSchoolName" TEXT NOT NULL,
    "jerseySize" TEXT NOT NULL,
    "hearAboutCamp" TEXT NOT NULL,
    "parentName" TEXT NOT NULL,
    "parentEmail" TEXT NOT NULL,
    "parentPhone" TEXT NOT NULL,
    "hasAllergies" BOOLEAN NOT NULL DEFAULT false,
    "allergiesDescription" TEXT,
    "takingMedication" BOOLEAN NOT NULL DEFAULT false,
    "medications" TEXT,
    "emergencyContactName" TEXT NOT NULL,
    "emergencyContactRelationship" TEXT NOT NULL,
    "emergencyContactAddress" TEXT NOT NULL,
    "emergencyContactPhone" TEXT NOT NULL,
    "confirmParentalResponsibility" BOOLEAN NOT NULL DEFAULT false,
    "confirmIndemnity" BOOLEAN NOT NULL DEFAULT false,
    "registrationOption" TEXT NOT NULL,
    "addBusService" BOOLEAN NOT NULL DEFAULT false,
    "paymentProofUrl" TEXT,
    "paymentProofPublicId" TEXT,
    "paymentProofFilename" TEXT,
    "paymentProofMimeType" TEXT,
    "paymentProofSize" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FootballCampRegistration_pkey" PRIMARY KEY ("id")
);
