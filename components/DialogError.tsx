import React from 'react';
import { Dialog,Button,Portal } from 'react-native-paper';
import { CircleX } from 'lucide-react-native';
import { poppinregular } from '../Constants/Constant';
import { poppinsemibold } from '../Constants/Constant';
import { rMS } from '../functions/moderatescale';
type props={
    ShowErrorDialog:boolean,
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>
}
const DialogError = ({ShowErrorDialog,setShowErrorDialog}:props) => {
  return (
        <Portal>
                <Dialog visible={ShowErrorDialog} onDismiss={() => setShowErrorDialog(false)}>
                    <CircleX size={rMS(60)} color={'red'} style={{alignSelf:'center'}} />
                    <Dialog.Title style={{alignSelf:'center',fontSize:rMS(16),fontFamily:poppinregular}}>Erreur interne du serveur</Dialog.Title>
                    <Dialog.Actions>
                    <Button onPress={() => setShowErrorDialog(false)} labelStyle={{fontSize:rMS(12),fontFamily:poppinsemibold}}  textColor="white" style={{flex:1,backgroundColor:'red',borderWidth:rMS(1)}}>Ok</Button>
                    </Dialog.Actions>
                </Dialog>
        </Portal>
  );
};

export default DialogError;
