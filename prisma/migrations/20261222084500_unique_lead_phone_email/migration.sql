-- DropIndex
DROP INDEX "leads_email_idx";

-- CreateIndex
CREATE UNIQUE INDEX "leads_phoneNumber_key" ON "leads"("phoneNumber");

-- CreateIndex
CREATE UNIQUE INDEX "leads_email_key" ON "leads"("email");
