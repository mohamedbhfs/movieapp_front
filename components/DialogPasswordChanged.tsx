import React from 'react';
import { Dialog,Portal } from 'react-native-paper';
import { Lock } from 'lucide-react-native';
import { rMS } from '../functions/moderatescale';
import { poppinsemibold, poppinsmedium, primarycolor } from '../Constants/Constant';
import { Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
const DialogPasswordChanged = ({navigation,showPasswordUpdatedDialog}:{navigation:NativeStackNavigationProp<ParametreScreen,'ChangePassword'>,showPasswordUpdatedDialog:boolean}) => {
  return (
    <Portal>
                <Dialog visible={showPasswordUpdatedDialog}>
                    <Lock size={rMS(60)} color={primarycolor} style={{alignSelf:'center',marginBottom:rMS(10)}}/>
                    <Text style={{alignSelf:'center',fontSize:rMS(16),fontFamily:poppinsemibold,marginBottom:rMS(5)}}>Password Changed</Text>
                    <Dialog.Content>
                        <Text style={{alignSelf:'center',fontSize:rMS(14),fontFamily:poppinsmedium,opacity:0.6,textAlign:'center',lineHeight:rMS(22)}}>Your password has changed successfully</Text>
                    </Dialog.Content>
                    <Dialog.Actions>
                        <TouchableOpacity  style={{paddingVertical:rMS(5),width:'100%',borderRadius:rMS(20),backgroundColor:primarycolor}} onPress={()=>navigation.navigate('MainTabs')}>
                            <Text style={{fontSize:rMS(14),fontFamily:poppinsmedium,color:'#fff',textAlign:'center'}}>Go To Dashboard</Text>
                        </TouchableOpacity>
                    </Dialog.Actions>
                </Dialog>
    </Portal>
  );
};

export default DialogPasswordChanged;
