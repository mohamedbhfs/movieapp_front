import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import React from 'react';
import { poppinregular, primarycolor } from '../Constants/Constant';
import {  Plus, UserRound } from 'lucide-react-native';
import { poppinsmedium } from '../Constants/Constant';
import { RefObject } from 'react';
import { ScrollView ,Image} from 'react-native';
import { rMS } from '../functions/moderatescale';
import { useTranslation } from 'react-i18next';
import { RFValue } from 'react-native-responsive-fontsize';
const SecendScreeSignUp = ({scrollref,setVisibleDialogUpload,imageUri}:{scrollref:RefObject<ScrollView|null>,setVisibleDialogUpload:React.Dispatch<React.SetStateAction<boolean>>,imageUri:string|null}) => {
    const {width} = Dimensions.get('screen');
    const {t} = useTranslation();
  return (
    <View style={{width:width - rMS(40)}}>
      <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff',marginBottom:rMS(60)}}>{t('Upload profile picture')}</Text>
      {!imageUri ? (<View style={{width:rMS(120),height:rMS(120),borderRadius:rMS(60),backgroundColor:'#DFE4EA',justifyContent:'center',alignItems:'center',marginHorizontal:'auto',marginBottom:rMS(100)}}>
        <UserRound color={'#A4B0BE'} size={rMS(70)}/>
        <TouchableOpacity style={{width:rMS(40),height:rMS(40),borderRadius:rMS(20),justifyContent:'center',alignItems:'center',backgroundColor:primarycolor,position:'absolute',left:'100%',top:'100%',transform:[{translateX:'-100%'},{translateY:'-100%'}]}} onPress={()=>setVisibleDialogUpload(true)}>
            <Plus size={rMS(25)} color={'#fff'}/>
        </TouchableOpacity>
      </View>) : (
        <Image source={{uri:imageUri}} width={rMS(120)} height={rMS(120)} style={{borderRadius:rMS(60),alignSelf:'center',marginBottom:rMS(100)}}/>
      )}
      <View style={{alignItems:'center',gap:rMS(10)}}>
        <TouchableOpacity style={{width:width * 0.8,paddingVertical:rMS(2),backgroundColor:primarycolor,alignItems:'center',justifyContent:'center',borderRadius:rMS(20)}}  onPress={()=>{scrollref.current?.scrollTo({ x: 2 * width - rMS(80), animated: true })}}>
                          <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Next')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SecendScreeSignUp;
