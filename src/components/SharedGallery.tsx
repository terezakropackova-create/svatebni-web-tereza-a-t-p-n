import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Camera, Upload, Check, X, LogIn, ImagePlus, Loader2 } from 'lucide-react';
import { db, auth, googleProvider } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { signInWithPopup, onAuthStateChanged, User } from 'firebase/auth';
import { weddingData } from '../data';

interface Photo {
  id: string;
  imageUrl: string;
  uploaderName: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: any;
}

export const SharedGallery = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploaderName, setUploaderName] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      // Admin check based on email
      setIsAdmin(currentUser?.email === 'tereza.kropackova@davame.com' && currentUser?.emailVerified === true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'photos'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPhotos = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Photo[];
      setPhotos(fetchedPhotos);
    }, (err) => {
      console.error("Firestore Error:", err);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          const MAX_SIZE = 1000;
          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Compress to JPEG with 0.6 quality to ensure it's well under 1MB
          const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
          resolve(dataUrl);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!uploaderName.trim()) {
      setError('Prosím, vyplňte své jméno před nahráním fotky.');
      return;
    }
    
    setError('');
    setIsUploading(true);
    setUploadSuccess(false);

    try {
      const compressedBase64 = await compressImage(file);
      
      // Check size (Firestore limit is 1MB, base64 is ~33% larger)
      if (compressedBase64.length > 1000000) {
        throw new Error('Obrázek je příliš velký i po kompresi.');
      }

      await addDoc(collection(db, 'photos'), {
        imageUrl: compressedBase64,
        uploaderName: uploaderName.trim(),
        status: 'pending',
        createdAt: serverTimestamp()
      });

      setUploadSuccess(true);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setTimeout(() => setUploadSuccess(false), 5000);
    } catch (err: any) {
      console.error("Upload error:", err);
      setError(err.message || 'Nahrávání selhalo. Zkuste to prosím znovu.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: 'approved' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'photos', id), { status: newStatus });
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Opravdu chcete tuto fotku smazat?')) {
      try {
        await deleteDoc(doc(db, 'photos', id));
      } catch (err) {
        console.error("Error deleting photo:", err);
      }
    }
  };

  const approvedPhotos = photos.filter(p => p.status === 'approved');
  const pendingPhotos = photos.filter(p => p.status === 'pending');
  
  // Combine predefined gallery with approved uploaded photos
  const allGalleryItems = [
    ...weddingData.gallery.map((url, i) => ({
      id: `predefined-${i}`,
      imageUrl: url,
      uploaderName: 'Tereza & Štěpán',
      isPredefined: true
    })),
    ...approvedPhotos.map(p => ({
      id: p.id,
      imageUrl: p.imageUrl,
      uploaderName: p.uploaderName,
      isPredefined: false
    }))
  ];

  return (
    <div className="w-full">
      {/* Upload Section */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[var(--color-cream-dark)] mb-12 text-center max-w-2xl mx-auto">
        <Camera className="w-10 h-10 text-[var(--color-gold)] mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-2">Sdílená fotogalerie</h3>
        <p className="text-[var(--color-navy)]/70 mb-6">
          Vyfoťte něco hezkého a podělte se o to s námi! Fotky se zobrazí v galerii po našem schválení.
        </p>
        
        <div className="flex flex-col gap-4 max-w-sm mx-auto">
          <input 
            type="text" 
            placeholder="Vaše jméno" 
            value={uploaderName}
            onChange={(e) => setUploaderName(e.target.value)}
            className="w-full border border-[var(--color-cream-dark)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-gold)] font-sans"
          />
          
          <div>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleUpload}
              disabled={isUploading}
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="w-full bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImagePlus className="w-5 h-5" />}
              {isUploading ? 'Nahrávám...' : 'Vybrat a nahrát fotku'}
            </button>
          </div>
          
          {error && <p className="text-red-500 text-sm font-sans">{error}</p>}
          {uploadSuccess && <p className="text-green-600 text-sm font-sans">Fotka byla úspěšně nahrána a čeká na schválení. Děkujeme!</p>}
        </div>
      </div>

      {/* Admin Section */}
      {isAdmin && pendingPhotos.length > 0 && (
        <div className="mb-12 bg-orange-50 p-6 rounded-2xl border border-orange-200">
          <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
            <Check className="w-5 h-5" /> Ke schválení ({pendingPhotos.length})
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pendingPhotos.map(photo => (
              <div key={photo.id} className="relative group rounded-lg overflow-hidden border border-orange-200 bg-white">
                <img src={photo.imageUrl} alt="Pending" className="w-full aspect-square object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                  <span className="text-white text-xs font-sans truncate">{photo.uploaderName}</span>
                  <div className="flex justify-between gap-2">
                    <button onClick={() => handleStatusChange(photo.id, 'approved')} className="bg-green-500 text-white p-1.5 rounded-md flex-1 flex justify-center hover:bg-green-600"><Check className="w-4 h-4" /></button>
                    <button onClick={() => handleStatusChange(photo.id, 'rejected')} className="bg-red-500 text-white p-1.5 rounded-md flex-1 flex justify-center hover:bg-red-600"><X className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Approved Gallery */}
      {allGalleryItems.length > 0 ? (
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {allGalleryItems.map((photo, i) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="break-inside-avoid relative group"
            >
              <img 
                src={photo.imageUrl} 
                alt={`Od ${photo.uploaderName}`} 
                className="w-full rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300"
                referrerPolicy="no-referrer"
              />
              {!photo.isPredefined && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-sans">Od: {photo.uploaderName}</p>
                </div>
              )}
              {isAdmin && !photo.isPredefined && (
                <button 
                  onClick={() => handleDelete(photo.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-md"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-[var(--color-navy)]/50">
          <Camera className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Zatím zde nejsou žádné fotky. Buďte první!</p>
        </div>
      )}

      {/* Admin Login Button (Hidden in plain sight) */}
      {!user && (
        <div className="mt-12 text-center">
          <button onClick={handleLogin} className="text-[var(--color-navy)]/30 hover:text-[var(--color-navy)]/60 transition-colors text-xs font-sans flex items-center justify-center gap-1 mx-auto">
            <LogIn className="w-3 h-3" /> Admin přihlášení
          </button>
        </div>
      )}
    </div>
  );
};
