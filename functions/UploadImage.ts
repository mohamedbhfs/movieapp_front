import React from 'react';
import ImagePicker from 'react-native-image-crop-picker';
import { UpdateImage } from './UpdateImage';
import { AppDispatch } from '../Redux/Store';
const isSquare = (width: number, height: number) => {
  return Math.abs(width - height) < 5;
};
export const UploadImage = async (setImageUri?:React.Dispatch<React.SetStateAction<string|null>>,dispatch?:AppDispatch) => {
  try {
    // 1. Choisir une image sans recadrage
    const image = await ImagePicker.openPicker({
      mediaType: 'photo',
      cropping: false,
    });

    const { width, height, path,mime } = image;

    // 2. Vérifie si l'image est déjà carrée
    if (isSquare(width, height)) {
      {setImageUri &&  setImageUri(path);}
      UpdateImage({Image_uri:path,mime,dispatch});
    }

    // 3. Sinon, ouvrir l’outil de recadrage
    const croppedImage = await ImagePicker.openCropper({
      path,
      width: Math.min(width, height),
      height: Math.min(width, height),
      cropping: true,
      cropperToolbarTitle: 'Recadrez en carré',
      cropperCircleOverlay: false,
      mediaType: 'photo',
    });

    console.log('📐 Image recadrée :', croppedImage.path);
    {setImageUri && setImageUri(croppedImage.path);}
    await UpdateImage({Image_uri:path,mime,dispatch});
  } catch (e) {
    console.log('Annulé ou erreur:', e);
    return null;
  }
};
