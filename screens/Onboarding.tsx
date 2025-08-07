import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import React from 'react';
import { StyleSheet } from 'react-native';
import { primarycolor } from '../Constants/Constant';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { rMS } from '../functions/moderatescale';
const {width,height} = Dimensions.get('screen');
type prop = NativeStackNavigationProp<ParametreScreen,'Onboarding'>;
const Onboarding = () => {
    const {t} = useTranslation();
    const navigation = useNavigation<prop>();
  return (
    <View style={styles.Container}>
        <Image source={require('../images/First_screen.jpg')} width={width} height={height} style={{position:'absolute'}} />
        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
            <View style={{marginBottom:60}}>
                <Image source={require('../images/Logo_blanc.png')}  style={{width:width*0.7,height:width* 0.7, alignSelf:'center'}}/>
            </View>
            <TouchableOpacity style={{backgroundColor:primarycolor,paddingHorizontal:40,paddingVertical:5,borderRadius:20,alignItems:'center'}} onPress={()=>navigation.navigate('Signup',{})}>
                <Text style={{fontSize:rMS(24),fontFamily:'ProtestRevolution-Regular',color:'#fff'}}>{t('Get Started')}</Text>
            </TouchableOpacity>
        </View>

    </View>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:10,
        flex:1,
    },
});
export default Onboarding;
