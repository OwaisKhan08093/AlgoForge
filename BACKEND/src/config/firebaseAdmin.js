const path = require("path");
const fs = require("fs");
const { initializeApp, getApps, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

function getCredential() {
    if (
        process.env.FIREBASE_PROJECT_ID &&
        process.env.FIREBASE_CLIENT_EMAIL &&
        process.env.FIREBASE_PRIVATE_KEY
    ) {
        return cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
        });
    }

    const localServiceAccountPath = path.resolve(
        __dirname,
        "../firebase-service-account.json"
    );
    if (fs.existsSync(localServiceAccountPath)) {
        const serviceAccount = require(localServiceAccountPath);
        return cert(serviceAccount);
    }

    throw new Error(
        "Firebase Admin credentials are not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY environment variables, or provide a local firebase-service-account.json file."
    );
}

const firebaseApp =
    getApps().length === 0
        ? initializeApp({
              credential: getCredential(),
          })
        : getApps()[0];

const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

module.exports = {
    db,
    auth,
    firebaseApp,
};
