import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    console.log(`mongoconex: ${process.env.MONGODB_CNN}`);

    await mongoose.connect(process.env.MONGODB_CNN!);
    console.log("Base de datos conectada");
  } catch (error) {
    throw new Error("Error al iniciar la base de datos Mongo");
  }
};
