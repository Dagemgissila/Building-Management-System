/*
  Warnings:

  - Changed the type of `level` on the `Floor` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Floor" DROP COLUMN "level",
ADD COLUMN     "level" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Floor_level_key" ON "Floor"("level");
