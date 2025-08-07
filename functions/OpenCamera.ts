import React from 'react';
import { CameraPermission } from './CameraPermission';
import ImagePicker from 'react-native-image-crop-picker';
import { UpdateImage } from './UpdateImage';
import { AppDispatch } from '../Redux/Store';
export const OpenCamera = async (setImageUri?:React.Dispatch<React.SetStateAction<string|null>>,dispatch?:AppDispatch) => {
  const hasPermission = await CameraPermission();
  if (!hasPermission) {
    console.log('permission refuse');
    return;
  }
  try {
    const image = await ImagePicker.openCamera({
      width: 300,
      height: 300,
      cropping: true,
      cropperCircleOverlay: false,
      mediaType: 'photo',
      compressImageQuality: 0.8,
     });
     {setImageUri && setImageUri(image.path);}
    await UpdateImage({Image_uri:image.path,mime:image.mime,dispatch});
  }
  catch(e){
    console.log('Erreur ou annulé:', e);
  }
};
