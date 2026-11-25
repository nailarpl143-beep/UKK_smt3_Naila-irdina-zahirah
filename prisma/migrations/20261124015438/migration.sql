/*
  Warnings:

  - You are about to drop the `fasility` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `type_unit` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `type_unit_fasility` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `fasility`;

-- DropTable
DROP TABLE `type_unit`;

-- DropTable
DROP TABLE `type_unit_fasility`;

-- CreateTable
CREATE TABLE `tbl_facility` (
    `kode_facility` VARCHAR(191) NOT NULL,
    `nama_facility` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`kode_facility`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tbl_type_unit` (
    `id_unit_type` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_type_unit` VARCHAR(191) NOT NULL,
    `branch_id` INTEGER NOT NULL,
    `create_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_unit_type`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tbl_type_unit_facility` (
    `id_unit_type` INTEGER NOT NULL,
    `kode_facility` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_unit_type`, `kode_facility`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
