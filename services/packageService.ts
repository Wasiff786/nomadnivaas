import {
    collection,
    getDocs,
    doc,
    getDoc,
    query,
    where,
    orderBy,
    limit
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { TravelPackage } from '../types';

const PACKAGES_COLLECTION = 'packages';

export const getAllPackages = async (): Promise<TravelPackage[]> => {
    try {
        const packagesRef = collection(db, PACKAGES_COLLECTION);
        const snapshot = await getDocs(packagesRef);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as TravelPackage[];
    } catch (error) {
        console.error('Error fetching packages:', error);
        // Return empty array if Firestore fails - will use local constants as fallback
        return [];
    }
};

export const getPackageById = async (id: string): Promise<TravelPackage | null> => {
    try {
        const packageRef = doc(db, PACKAGES_COLLECTION, id);
        const packageSnap = await getDoc(packageRef);

        if (packageSnap.exists()) {
            return {
                id: packageSnap.id,
                ...packageSnap.data()
            } as TravelPackage;
        }
        return null;
    } catch (error) {
        console.error('Error fetching package:', error);
        return null;
    }
};

export const searchPackages = async (searchTerm: string): Promise<TravelPackage[]> => {
    try {
        const packagesRef = collection(db, PACKAGES_COLLECTION);
        const q = query(
            packagesRef,
            where('title', '>=', searchTerm),
            where('title', '<=', searchTerm + '\uf8ff'),
            limit(50)
        );
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as TravelPackage[];
    } catch (error) {
        console.error('Error searching packages:', error);
        return [];
    }
};


