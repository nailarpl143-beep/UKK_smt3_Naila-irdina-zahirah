-- CreateTable
CREATE TABLE `type_unit` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `namaTypeUnit` VARCHAR(191) NOT NULL,
    `branchId` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
