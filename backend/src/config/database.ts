// Убрал логику призмы, так как она не нужна для тестов и может вызвать проблемы при запуске без базы данных.

export type PrismaLike = {
  $connect?: () => Promise<void>;
  $disconnect?: () => Promise<void>;
};

const prisma: PrismaLike = {};

export default prisma;
