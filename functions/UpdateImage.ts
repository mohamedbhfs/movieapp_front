import EncryptedStorage from "react-native-encrypted-storage";
import { api } from "../src/api/api";
import { AppDispatch } from "../Redux/Store";
import { setImage } from "../Redux/PersonalInfosSlice";

export const UpdateImage = async({Image_uri,mime,dispatch}:{Image_uri:string,mime:string,dispatch?:AppDispatch})=>{
    const extension = mime.split('/')[1];
    const formData = new FormData();
    formData.append('profile',{
        uri:Image_uri,
        type:mime,
        name:`profile_iamge.${extension}`,
    } as any);
    EncryptedStorage.getItem('accessToken').then((access)=>{
        api.post('/user/updateimage',formData,{
        headers:{
            'Content-Type':'multipart/form-data',
            'Authorization':access,
        },
    }).then((reponse)=>{
        dispatch && dispatch(setImage(reponse.data.secure_url));
    }).catch((err)=>{
        console.log(err);
    });
    });
};
