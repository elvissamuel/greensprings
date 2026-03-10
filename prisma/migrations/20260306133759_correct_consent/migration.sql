-- AlterTable
ALTER TABLE "FootballCampRegistration" ALTER COLUMN "emergencyContactName" DROP NOT NULL,
ALTER COLUMN "emergencyContactRelationship" DROP NOT NULL,
ALTER COLUMN "emergencyContactAddress" DROP NOT NULL,
ALTER COLUMN "emergencyContactPhone" DROP NOT NULL;

-- AlterTable
-- ALTER TABLE "Parent" ADD COLUMN     "relationshipToStudent" TEXT;
