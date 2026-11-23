-- CreateTable
CREATE TABLE `Fasility` (
    `kodeFasility` VARCHAR(191) NOT NULL,
    `namaFasility` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Fasility_kodeFasility_key`(`kodeFasility`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
