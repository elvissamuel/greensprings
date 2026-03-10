-- AlterTable
ALTER TABLE "FootballCampRegistration" ADD COLUMN     "consentAssumptionOfRisk" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "consentCodeOfConduct" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "consentLiabilityWaiver" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "consentMedical" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "consentPersonalProperty" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "consentPhotoMedia" BOOLEAN NOT NULL DEFAULT false;


-- done