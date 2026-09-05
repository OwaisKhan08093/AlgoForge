const { initializeApp, getApps, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

const serviceAccount = require("../firebase-service-account.json");

const firebaseApp =
    getApps().length === 0
        ? initializeApp({
              credential: cert(serviceAccount),
          })
        : getApps()[0];

const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

module.exports = {
    db,
    auth,
    firebaseApp,
};
