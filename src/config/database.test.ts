import { prisma } from "./database.js";

async function testConnection() {
  try {
    await prisma.$connect();

    console.log("Conexión con MySQL establecida correctamente.");

    const categories = await prisma.category.findMany();

    console.log("Categorías registradas:", categories);
  } catch (error) {
    console.error("Error al conectar con MySQL:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
