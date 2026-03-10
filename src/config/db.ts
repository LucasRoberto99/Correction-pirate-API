import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("MongoDB connecté");
  } catch (error) {
    console.error("Erreur de connexion MongoDB");
    process.exit(1); // couper le serveur
  }
};

export default connectDB;
