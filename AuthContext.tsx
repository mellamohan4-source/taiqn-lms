import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc, runTransaction } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Helper to generate sequential Student ID: TNX-YYYY-NNNN
const generateStudentId = async () => {
  const currentYear = new Date().getFullYear().toString();
  const counterRef = doc(db, 'metadata', 'counters');
  
  try {
    return await runTransaction(db, async (transaction) => {
      const counterDoc = await transaction.get(counterRef);
      let newSeq = 1;
      
      if (counterDoc.exists()) {
        const data = counterDoc.data();
        if (data[currentYear]) {
          newSeq = data[currentYear] + 1;
        }
      }
      
      transaction.set(counterRef, {
        [currentYear]: newSeq
      }, { merge: true });
      
      return `TNX-${currentYear}-${newSeq.toString().padStart(4, '0')}`;
    });
  } catch (e) {
    console.error("Failed to generate Student ID:", e);
    return `TNX-${currentYear}-TEMP`; // Fallback
  }
};

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Check if user is admin
        try {
          const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
          if (adminDoc.exists()) {
            setIsAdmin(true);
          } else {
            setIsAdmin(false);
          }
        } catch (error) {
          console.error("Error checking admin role (admins collection):", error);
        }
          
        try {
          // Ensure student profile exists
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (!userDoc.exists() && currentUser.email) {
            const studentId = await generateStudentId();
            await setDoc(userDocRef, {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName || '',
              studentId,
              role: 'student',
              createdAt: new Date().toISOString()
            });
          }
        } catch (error) {
          console.error("Error checking/creating user profile (users collection):", error);
        }
      } else {
        setIsAdmin(false);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, signInWithGoogle, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
