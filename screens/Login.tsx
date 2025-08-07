import { View, Text, StyleSheet, Dimensions ,Image, TouchableOpacity, TextInput, ActivityIndicator} from 'react-native';
import React, { useState } from 'react';
import { backgroundcolor, buttonColor, poppinregular, poppinsmedium, primarycolor } from '../Constants/Constant';
import {   Eye, Lock, Mail } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { AuthEmail } from '../functions/AuthEmail';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { rMS } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Schema } from '../Types/LoginSchema';
import { LoginFunc } from '../functions/LoginFunc';
const {height,width} = Dimensions.get('screen');
type props = NativeStackNavigationProp<ParametreScreen>;
const champs = ['Email','Password'] as const;
const onSubmit = ({data,setShowErrorDialog,setTextResultError,navigation,setLoading}:{data:{'Email':string,'Password':string},setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,setTextResultError:React.Dispatch<React.SetStateAction<string|null>>,navigation:NativeStackNavigationProp<ParametreScreen>,setLoading:React.Dispatch<React.SetStateAction<boolean>>})=>{
  LoginFunc({data,setShowErrorDialog,setTextResultError,navigation,setLoading});
};
const Login = () => {
    const navigation = useNavigation<props>();
    const {t} = useTranslation();
    const [visiblePassword,setVisiblePassword] = useState(true);
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const [textResultError,setTextResultError] = useState<string|null>(null);
    const [loading,setLoading] = useState(false);
    const inset = useSafeAreaInsets();
    const  {control,handleSubmit,formState:{errors}} = useForm({
      resolver:zodResolver(Schema),
      defaultValues:{
        Email:'',
        Password:'',
      },
      criteriaMode:'firstError',
      reValidateMode:'onChange',
    });
  return (
    <PaperProvider>
      <View style={[styles.Container,{paddingTop:inset.top}]}>
        <Text style={{fontSize:rMS(24),fontFamily:poppinsmedium,color:'#fff',textAlign:'center',marginBottom:rMS(40)}}>{t('Login')}</Text>
        <View style={{flexDirection:'row',justifyContent:'space-evenly',marginBottom:rMS(30)}}>
          <TouchableOpacity style={{flexDirection:'row',gap:rMS(5),backgroundColor:buttonColor,paddingHorizontal:rMS(10),borderRadius:rMS(20),paddingVertical:rMS(5)}} onPress={async()=>{
            AuthEmail({setShowErrorDialog,navigation});
          }}>
              <Image source={require('../images/Google_logo.png')} style={{width:rMS(20),height:undefined,aspectRatio:1}}/>
              <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:'#fff'}}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{flexDirection:'row',gap:rMS(5),backgroundColor:buttonColor,paddingHorizontal:rMS(10),borderRadius:rMS(20),paddingVertical:rMS(5)}}>
              <Image source={require('../images/Facebook_Logo.png')} style={{width:rMS(20),height:undefined,aspectRatio:1}}/>
              <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:'#fff'}}>Facebook</Text>
          </TouchableOpacity>
        </View>
        <View style={{width:width - rMS(40),position:'relative',justifyContent:'center',alignItems:'center',marginBottom:height*0.1}}>
          <View style={{position:'absolute',width:width - rMS(40),height:rMS(0.5),backgroundColor:'#fff'}}/>
          <View style={{backgroundColor:backgroundcolor,paddingHorizontal:rMS(5)}}>
              <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Or')}</Text>
          </View>
        </View>
        <View style={{marginBottom:rMS(40),gap:rMS(20)}}>
          {
            champs.map((champ,index)=>{
              return (
                <View key={index}>
                    <Controller
                    control={control}
                    name={champ}
                    render={({field:{onChange,value}})=>(
                      <>
                      <View style={{paddingHorizontal:rMS(5),borderBottomWidth:rMS(0.5),borderBottomColor:'#fff',flexDirection:'row',gap:rMS(5),alignItems:'center',marginBottom:rMS(5)}}>
                        {index === 0 ? <Mail size={rMS(20)} color={primarycolor}/> : <Lock size={rMS(20)} color={primarycolor}/>}
                        <TextInput placeholder={champ} placeholderTextColor={'rgba(256,256,256,0.6)'} style={{width:'100%',fontSize:RFValue(12),fontFamily:poppinregular,color:'#fff',flex:1}} selectionColor={'#343448'} onChangeText={onChange} value={value} secureTextEntry={index === 1 && visiblePassword}/>
                        {index === 1 && (
                          <TouchableOpacity onPress={()=>setVisiblePassword(!visiblePassword)}>
                            <Eye size={rMS(20)} color={primarycolor}/>
                          </TouchableOpacity>
                        )}
                        </View>
                         {errors[champ]?.message && (
                            <Text style={{fontSize:RFValue(13),fontFamily:poppinregular,color:'red',opacity:0.9,transform:[{translateY:rMS(5)}]}}>{errors[champ]?.message}</Text>
                                            )
                            }
                        </>
                  )}
                  />
              </View>
              );
            })
          }
        </View>
        <View style={{justifyContent:'center',alignItems:'center',marginBottom:!textResultError ? rMS(40) : rMS(20)}}>
          <TouchableOpacity style={{width:width * 0.8,height:width * 0.1,backgroundColor:primarycolor,alignItems:'center',justifyContent:'center',borderRadius:rMS(20)}} disabled={loading} onPress={handleSubmit((data)=>{setLoading(true);onSubmit({setShowErrorDialog,data,setTextResultError,navigation,setLoading})})}>
              {!loading ? <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Login')}</Text> : <ActivityIndicator color={'#fff'}/>}
          </TouchableOpacity>
        </View>
         {
            textResultError && (
                <Text style={{fontSize:RFValue(13),fontFamily:poppinregular,color:'red',textAlign:'center',opacity:0.9,marginBottom:rMS(20)}}>{textResultError}</Text>
            )
        }
        <View style={{flexDirection:'row',justifyContent:'center'}}>
          <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'#fff'}}>{t('Don’t have account ?')}</Text>
          <TouchableOpacity onPress={()=>navigation.navigate('Signup',{})}>
              <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:primarycolor}}>{t('Create Account')}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
    </PaperProvider>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:rMS(20),
        flex:1,
        backgroundColor:backgroundcolor,
    },
});
export default Login;
