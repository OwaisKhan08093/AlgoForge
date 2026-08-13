const admin = require("firebase-admin");

if (!admin.apps || admin.apps.length === 0) {
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey,
        }),
    });
}

const { getFirestore } = require("firebase-admin/firestore");

const db = getFirestore();
const auth = admin.auth();

module.exports = {
    admin,
    db,
    auth,
};
