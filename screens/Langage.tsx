import { View, TouchableOpacity,StyleSheet, Dimensions,Text ,Image} from 'react-native';
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react-native';
import { backgroundcolor ,filterColor,poppinregular, poppinsmedium, primarycolor} from '../Constants/Constant';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { rMS } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { useTranslation } from 'react-i18next';
import i18n from '../config/i18n';
const {width,height} = Dimensions.get('screen');
const Langage = () => {
    const insets = useSafeAreaInsets();
    const [selected,setSelected] = useState('Franch');
    const initialSelected = 'Franch';
    const {t} = useTranslation();
  return (
    <View style={[styles.Container,{paddingTop:insets.top}]}>
       <View style={{position:'relative',marginBottom:rMS(150)}}>
            <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff',position:'absolute',left:'50%',transform:[{translateX:'-50%'}]}}>{t('Select langage')}</Text>
            <TouchableOpacity style={{width:rMS(35),aspectRatio:1,borderRadius:rMS(20),justifyContent:'center',alignItems:'center',backgroundColor:filterColor}} onPress={()=>console.log('mohame')}>
                <ArrowLeft size={rMS(20)} color={'#fff'}/>
            </TouchableOpacity>
       </View>
       <View style={{gap:rMS(20),marginBottom:rMS(50)}}>
                <TouchableOpacity style={{flexDirection:'row',alignItems:'center',gap:rMS(20),paddingHorizontal:rMS(10),paddingVertical:rMS(5),backgroundColor:backgroundcolor,borderRadius:rMS(15),borderWidth:rMS(1),borderColor:selected !== 'Franch' ? 'rgba(255,255,255,0.2)':primarycolor}} onPress={()=>{selected !== 'Franch' && setSelected('Franch')}}>
                    <Image source={require('../images/france.png')} style={{width:rMS(35),height:undefined,aspectRatio:3 / 2}}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Franch (Fr)</Text>
                </TouchableOpacity>
                 <TouchableOpacity style={{flexDirection:'row',alignItems:'center',gap:rMS(20),paddingHorizontal:rMS(10),paddingVertical:rMS(5),backgroundColor:backgroundcolor,borderRadius:rMS(15),borderWidth:rMS(1),borderColor:selected !== 'English' ?'rgba(255,255,255,0.2)':primarycolor}} onPress={()=>{selected !== 'English' && setSelected('English')}}>
                    <Image source={require('../images/etatunis.png')} style={{width:rMS(35),height:undefined,aspectRatio:3 / 2}}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>English (Us)</Text>
                </TouchableOpacity>
       </View>
       <TouchableOpacity style={{paddingHorizontal:rMS(10),paddingVertical:rMS(2),borderRadius:rMS(20),backgroundColor:selected === initialSelected ? filterColor : primarycolor}} onPress={()=>{i18n.changeLanguage('fr');}}>
          <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',textAlign:'center'}}>{t('Save')}</Text>
       </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:rMS(10),
        width:width,
        height:height,
        backgroundColor:backgroundcolor,
    },
});
export default Langage;
