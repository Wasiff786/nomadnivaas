// Run this once to migrate existing Firebase Auth users to Firestore
// Usage: node scripts/migrate-users.js

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyAss-4pVpOxeffXskzMgsRAqXxhe-D11-g",
    authDomain: "nomad-nivaas.firebaseapp.com",
    projectId: "nomad-nivaas",
    storageBucket: "nomad-nivaas.firebasestorage.app",
    messagingSenderId: "462490193106",
    appId: "1:462490193106:web:1f9465f92621f782f0710b",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Manually add the two users you mentioned
const users = [
    {
        uid: 'x5nBQbdJqfQA9i2XWWnaZgf1C5m1',
        email: 'wasifhyd123@gmail.com',
        displayName: 'Wasif',
        provider: 'google.com'
    },
    {
        uid: 'sDFvQBqutjQZMZKKxRTpGlzxNL13',
        email: 'wasif786hyd@gmail.com',
        displayName: 'Wasif',
        provider: 'google.com'
    }
];

async function migrateUsers() {
    console.log('Starting user migration...');

    for (const user of users) {
        try {
            await setDoc(doc(db, 'users', user.uid), {
                uid: user.uid,
                displayName: user.displayName,
                email: user.email,
                photoURL: '',
                provider: user.provider,
                createdAt: new Date('2025-12-14').toISOString(),
                lastLoginAt: new Date().toISOString(),
            });
            console.log(`✅ Migrated user: ${user.email}`);
        } catch (error) {
            console.error(`❌ Failed to migrate ${user.email}:`, error.message);
        }
    }

    console.log('Migration complete!');
    process.exit(0);
}

migrateUsers();
