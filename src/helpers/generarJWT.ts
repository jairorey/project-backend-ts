import jwt from "jsonwebtoken";
export const generarJWT = (uid = "") => {
  try {
    console.log("cargaaa");

    return new Promise((resolve, reject) => {
      const payload = { uid };
      jwt.sign(
        payload,
        process.env.SECRETKEYTOKEN!,
        {
          expiresIn: "4h",
        },
        (err, token) => {
          if (err) {
            console.log(`error al generar jwt: ${err}`);

            reject("No se pudo generar el token");
          } else {
            resolve(token);
          }
        }
      );
    });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
  }
};
