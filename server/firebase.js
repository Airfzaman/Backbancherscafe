import admin from 'firebase-admin';
import * as dotenv from 'dotenv';
dotenv.config();

import serviceAccount from './serviceAccountKey.json' assert { type: "json" };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export const adminAuth = admin.auth();
