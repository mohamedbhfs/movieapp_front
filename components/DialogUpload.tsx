import React from 'react';
import { Dialog,Button,Portal } from 'react-native-paper';
import {  poppinregular, poppinsemibold, primarycolor } from '../Constants/Constant';
import { Text ,TouchableOpacity} from 'react-native';
import { Camera, FolderClosed } from 'lucide-react-native';
import { OpenCamera } from '../functions/OpenCamera';
import { UploadImage } from '../functions/UploadImage';
import { RFValue } from 'react-native-responsive-fontsize';
import { rMS } from '../functions/moderatescale';
import { AppDispatch } from '../Redux/Store';
type props = {
  setVisibleDialogUpload:React.Dispatch<React.SetStateAction<boolean>>,
  visibleDialogUpload:boolean,
  setImageUri?:React.Dispatch<React.SetStateAction<string|null>>,
  dispatch?:AppDispatch,
}
const DialogUpload = ({setVisibleDialogUpload,visibleDialogUpload,setImageUri,dispatch}:props) => {
  return (
    <Portal>
            <Dialog visible={visibleDialogUpload} >
                <Dialog.Title style={{alignSelf:'center',fontSize:20,fontFamily:poppinsemibold,marginBottom:20}}>Upload Image</Dialog.Title>
                <Dialog.Content>
                  <TouchableOpacity style={{flexDirection:'row',gap:10,marginBottom:20}} onPress={()=>{UploadImage(setImageUri,dispatch); setVisibleDialogUpload(false);}}>
                    <FolderClosed size={rMS(20)}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular}}>Upload from gallery</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={{flexDirection:'row',gap:10,width:'80%',paddingVertical:5}} onPress={async()=>{await OpenCamera(setImageUri,dispatch); setVisibleDialogUpload(false);}}>
                    <Camera size={rMS(20)}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular}}>Take photo</Text>
                  </TouchableOpacity>
                </Dialog.Content>
                <Dialog.Actions style={{marginTop:-10}}>
                       <Button textColor={primarycolor} onPress={() => setVisibleDialogUpload(false)}>Cancel</Button>
                </Dialog.Actions>
            </Dialog>
    </Portal>
  );
};

export default DialogUpload;
