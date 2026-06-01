/*
  Warnings:

  - A unique constraint covering the columns `[uid]` on the table `Student` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Student" ADD COLUMN "photo" TEXT;
ALTER TABLE "Student" ADD COLUMN "uid" TEXT;

-- CreateTable
CREATE TABLE "StudentDocument" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "studentId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StudentDocument_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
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
    "showDescription" BOOLEAN NOT NULL DEFAULT true,
    "showHizb" BOOLEAN NOT NULL DEFAULT true,
    "showType" BOOLEAN NOT NULL DEFAULT true,
    "studentId" INTEGER NOT NULL,
    CONSTRAINT "Certificate_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Certificate" ("description", "hizbNumber", "id", "isFullQuran", "issuedAt", "studentId", "title") SELECT "description", "hizbNumber", "id", "isFullQuran", "issuedAt", "studentId", "title" FROM "Certificate";
DROP TABLE "Certificate";
ALTER TABLE "new_Certificate" RENAME TO "Certificate";
CREATE TABLE "new_Memorization" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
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
INSERT INTO "new_Memorization" ("createdAt", "endDate", "evaluation", "fromAyah", "hizb", "id", "isCompleted", "notes", "pages", "startDate", "studentId", "surah", "toAyah", "toHizb", "toSurah") SELECT "createdAt", "endDate", "evaluation", "fromAyah", "hizb", "id", "isCompleted", "notes", "pages", "startDate", "studentId", "surah", "toAyah", "toHizb", "toSurah" FROM "Memorization";
DROP TABLE "Memorization";
ALTER TABLE "new_Memorization" RENAME TO "Memorization";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Student_uid_key" ON "Student"("uid");
