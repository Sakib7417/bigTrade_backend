-- AlterTable
ALTER TABLE "User" ADD COLUMN     "antiPhishingCode" TEXT;

-- CreateTable
CREATE TABLE "SavedWithdrawalAddress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "network" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedWithdrawalAddress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SavedWithdrawalAddress_userId_idx" ON "SavedWithdrawalAddress"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedWithdrawalAddress_userId_address_key" ON "SavedWithdrawalAddress"("userId", "address");

-- AddForeignKey
ALTER TABLE "SavedWithdrawalAddress" ADD CONSTRAINT "SavedWithdrawalAddress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
