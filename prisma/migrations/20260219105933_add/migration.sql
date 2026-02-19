-- DropForeignKey
ALTER TABLE "Space" DROP CONSTRAINT "Space_floorId_fkey";

-- DropForeignKey
ALTER TABLE "TenantContact" DROP CONSTRAINT "TenantContact_tenantId_fkey";

-- AddForeignKey
ALTER TABLE "TenantContact" ADD CONSTRAINT "TenantContact_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Space" ADD CONSTRAINT "Space_floorId_fkey" FOREIGN KEY ("floorId") REFERENCES "Floor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
