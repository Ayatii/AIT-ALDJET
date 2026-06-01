/*
  Warnings:

  - You are about to drop the column `groupId` on the `Student` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "MemorizationPlan" ADD COLUMN "targetToHizb" TEXT;
ALTER TABLE "MemorizationPlan" ADD COLUMN "targetToSurah" TEXT;

-- AlterTable
ALTER TABLE "SchoolSettings" ADD COLUMN "schoolLogo" TEXT;

-- CreateTable
CREATE TABLE "StudentGroup" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "studentId" INTEGER NOT NULL,
    "groupId" INTEGER NOT NULL,
    "enrolledAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StudentGroup_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "StudentGroup_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "Group" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Certificate" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "issuedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "hizbNumber" INTEGER,
    "isFullQuran" BOOLEAN NOT NULL DEFAULT false,
    "studentId" INTEGER NOT NULL,
    CONSTRAINT "Certificate_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Certificate" ("description", "id", "issuedAt", "studentId", "title") SELECT "description", "id", "issuedAt", "studentId", "title" FROM "Certificate";
DROP TABLE "Certificate";
ALTER TABLE "new_Certificate" RENAME TO "Certificate";
CREATE TABLE "new_Memorization" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "surah" TEXT NOT NULL,
    "toSurah" TEXT,
    "fromAyah" INTEGER,
    "toAyah" INTEGER,
    "hizb" TEXT,
    "toHizb" TEXT,
    "pages" INTEGER,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "startDate" DATETIME,
    "endDate" DATETIME,
    "evaluation" TEXT,
    "notes" TEXT,
    "studentId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Memorization_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Memorization" ("createdAt", "endDate", "evaluation", "fromAyah", "hizb", "id", "notes", "pages", "startDate", "studentId", "surah", "toAyah") SELECT "createdAt", "endDate", "evaluation", "fromAyah", "hizb", "id", "notes", "pages", "startDate", "studentId", "surah", "toAyah" FROM "Memorization";
DROP TABLE "Memorization";
ALTER TABLE "new_Memorization" RENAME TO "Memorization";
CREATE TABLE "new_Student" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "birthDate" DATETIME,
    "phone" TEXT,
    "address" TEXT,
    "guardian" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Student" ("address", "birthDate", "createdAt", "firstName", "guardian", "id", "lastName", "phone", "updatedAt") SELECT "address", "birthDate", "createdAt", "firstName", "guardian", "id", "lastName", "phone", "updatedAt" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "StudentGroup_studentId_groupId_key" ON "StudentGroup"("studentId", "groupId");
