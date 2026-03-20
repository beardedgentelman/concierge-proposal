-- AlterTable
ALTER TABLE "Proposal" ADD COLUMN "rejectedAt" DATETIME;
ALTER TABLE "Proposal" ADD COLUMN "rejectionComment" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ProposalItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "proposalId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "subcategory" TEXT NOT NULL DEFAULT '',
    "title" TEXT NOT NULL,
    "description" TEXT,
    "date" DATETIME,
    "time" TEXT,
    "estimatedPrice" REAL NOT NULL DEFAULT 0,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "removedByMember" BOOLEAN NOT NULL DEFAULT false,
    "memberComment" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProposalItem_proposalId_fkey" FOREIGN KEY ("proposalId") REFERENCES "Proposal" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_ProposalItem" ("category", "createdAt", "date", "description", "estimatedPrice", "id", "proposalId", "sortOrder", "subcategory", "time", "title") SELECT "category", "createdAt", "date", "description", "estimatedPrice", "id", "proposalId", "sortOrder", "subcategory", "time", "title" FROM "ProposalItem";
DROP TABLE "ProposalItem";
ALTER TABLE "new_ProposalItem" RENAME TO "ProposalItem";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
