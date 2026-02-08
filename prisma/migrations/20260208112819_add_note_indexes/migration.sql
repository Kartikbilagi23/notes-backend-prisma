-- CreateIndex
CREATE INDEX "Note_userId_deleted_idx" ON "Note"("userId", "deleted");

-- CreateIndex
CREATE INDEX "Note_userId_updatedAt_idx" ON "Note"("userId", "updatedAt");
