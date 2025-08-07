import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import Modal from 'react-native-modal';
import { RFValue } from 'react-native-responsive-fontsize';
import { filterColor, poppinsmedium, primarycolor } from '../Constants/Constant';
import { rMS, rWid } from '../functions/moderatescale';
import { Logout } from '../functions/Logout';
import { LogOut } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
type prop = NativeStackNavigationProp<ParametreScreen,'Setting'>;
const ModalLogout = ({setShowErrorDialog}:{setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>}) => {
  const [loading,setLoading] = useState(false);
  const [visibleModalLogout,setVisibleModalLogout] = useState(false);
  const {t} = useTranslation();
  const navigation = useNavigation<prop>();
  return (
    <>
    <TouchableOpacity style={{flexDirection:'row',height:rMS(30) ,paddingVertical:rMS(2),paddingHorizontal:rMS(10),backgroundColor:filterColor,borderRadius:rMS(20),alignItems:'center'}} onPress={()=>{setVisibleModalLogout(true)}}>
          <LogOut size={rMS(20)} color={'#fff'} style={{position:'absolute',left:rMS(10)}}/>
          <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',textAlign:'center',flex:1}}>{t('Log out')}</Text>
    </TouchableOpacity>
    <Modal isVisible={visibleModalLogout} animationIn={'fadeIn'} animationOut={'fadeOut'}  backdropColor="black" backdropOpacity={0.32}  useNativeDriver style={{alignItems:'center'}}>
      <View style={styles.container}>
        <Text style={styles.title}>Logout</Text>
        <Text style={styles.message}>Are you sure you want to logout?</Text>
        <View style={styles.buttons}>
         <TouchableOpacity style={styles.button} onPress={()=>setVisibleModalLogout(false)} disabled={loading} >
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button,{backgroundColor:primarycolor,width:rMS(100)}]} disabled={loading} onPress={()=>{Logout({setLoading,setShowErrorDialog,navigation,setVisibleModalLogout})}}>
            {!loading  ? <Text style={styles.confirm}>Confirm</Text> : <ActivityIndicator color={'#fff'}/>}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: rMS(20),
    paddingVertical: rMS(20),
    paddingHorizontal: rMS(20),
    width:rWid(0.8),
  },
  title: {
    fontSize: RFValue(16),
    fontFamily: poppinsmedium,
    marginBottom: rMS(10),
    textAlign:'center',
    color:primarycolor,
  },
  message: {
    fontSize: RFValue(13),
    marginBottom: rMS(20),
    textAlign:'center',
    fontFamily:poppinsmedium,
    opacity:0.8,
  },
  buttons: {
    alignItems: 'flex-end',
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:rMS(10)
  },
  cancel: {
    fontFamily:poppinsmedium,
    fontSize:rMS(14),
    color:primarycolor,
  },
  confirm:{
    fontFamily:poppinsmedium,
    fontSize:rMS(14),
    color:'#fff',
  },
  button:{
    paddingVertical:rMS(5),
    paddingHorizontal:rMS(20),
    borderRadius:rMS(20),
    height:rMS(30),
  },
});

export default ModalLogout;
