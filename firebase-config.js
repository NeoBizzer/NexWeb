// Firebase web-app config for NEX.
// This is safe to be public. Security comes from the Firestore rules, not from hiding this.
export const firebaseConfig = {
  apiKey: "AIzaSyBMp20rNOlwFyRqFEIeNhc_M22vPbtf_Fo",
  authDomain: "nexnet-4fe70.firebaseapp.com",
  projectId: "nexnet-4fe70",
  appId: "1:564954219813:web:30987fd9f9ed01cdb8c6cc"
};

// Cloudinary (free image hosting) used by the admin page for uploading photos.
// Fill these two in after creating your Cloudinary account + unsigned upload preset.
export const cloudinary = {
  cloudName: "msynkklh",
  uploadPreset: "nex_unsigned"
};
