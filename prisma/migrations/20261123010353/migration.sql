/*
  Warnings:

  - A unique constraint covering the columns `[kodeUser]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `kodeUser` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `users` ADD COLUMN `kodeUser` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `users_kodeUser_key` ON `users`(`kodeUser`);
