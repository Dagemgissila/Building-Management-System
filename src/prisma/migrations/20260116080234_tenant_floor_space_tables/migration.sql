-- CreateEnum
CREATE TYPE "TenantStatus" AS ENUM ('PROSPECTIVE', 'ACTIVE', 'INACTIVE', 'SUSPENDED', 'BLACKLISTED', 'EVICTED', 'BANKRUPT');

-- CreateEnum
CREATE TYPE "TenantRole" AS ENUM ('OWNER', 'CEO', 'MANAGER', 'ACCOUNTANT', 'LEGAL');

-- CreateEnum
CREATE TYPE "TenantType" AS ENUM ('COMPANY', 'INDIVIDUAL', 'GOVERNMENT', 'NGO');

-- CreateEnum
CREATE TYPE "SpaceStatus" AS ENUM ('AVAILABLE', 'OCCUPIED', 'RESERVED', 'MAINTENANCE');

-- CreateTable
CREATE TABLE "Industry" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Industry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tenant" (
    "id" SERIAL NOT NULL,
    "legalName" TEXT NOT NULL,
    "tradeName" TEXT,
    "registrationNo" TEXT,
    "taxId" TEXT,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "address" TEXT,
    "industryId" INTEGER NOT NULL,
    "tenantType" "TenantType" NOT NULL,
    "status" "TenantStatus" NOT NULL DEFAULT 'PROSPECTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tenant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantContact" (
    "id" SERIAL NOT NULL,
    "tenantId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "role" "TenantRole" NOT NULL DEFAULT 'MANAGER',
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "TenantContact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Floor" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "totalSpace" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Floor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Space" (
    "id" SERIAL NOT NULL,
    "floorId" INTEGER NOT NULL,
    "spaceNumber" TEXT NOT NULL,
    "areaSqm" DECIMAL(10,2),
    "baseRent" DECIMAL(12,2),
    "status" "SpaceStatus" NOT NULL DEFAULT 'AVAILABLE',

    CONSTRAINT "Space_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Industry_name_key" ON "Industry"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Space_spaceNumber_key" ON "Space"("spaceNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Space_floorId_spaceNumber_key" ON "Space"("floorId", "spaceNumber");

-- AddForeignKey
ALTER TABLE "Tenant" ADD CONSTRAINT "Tenant_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "Industry"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantContact" ADD CONSTRAINT "TenantContact_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Space" ADD CONSTRAINT "Space_floorId_fkey" FOREIGN KEY ("floorId") REFERENCES "Floor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
