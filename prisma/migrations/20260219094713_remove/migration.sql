-- AlterEnum
ALTER TYPE "TenantRole" ADD VALUE 'OTHER';

-- DropIndex
DROP INDEX "Space_floorId_spaceNumber_key";
