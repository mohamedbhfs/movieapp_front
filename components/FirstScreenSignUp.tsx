import { View, Text, Dimensions, ScrollView, ActivityIndicator } from 'react-native';
import React, { RefObject } from 'react';
import { TouchableOpacity,Image,TextInput } from 'react-native';
import { buttonColor ,poppinsmedium,poppinregular,primarycolor,backgroundcolor} from '../Constants/Constant';
import { Eye,CircleUser,Mail,Lock } from 'lucide-react-native';
import { useState } from 'react';
import { rMS } from '../functions/moderatescale';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Schema } from '../Types/SignUpSchema';
import { Controller } from 'react-hook-form';
import { RFValue } from 'react-native-responsive-fontsize';
import { Signup } from '../functions/Signup';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
const {width} = Dimensions.get('screen');
type props = NativeStackNavigationProp<ParametreScreen>;
const FirstScreenSignUp = ({scrollref,setShowErrorDialog}:{scrollref:RefObject<ScrollView|null>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>}) => {
    const navigation = useNavigation<props>();
    const [visiblePassword,setVisiblePassword] = useState(true);
    const {t} = useTranslation();
    const [textResultError,setTextResultError] = useState<string|null>(null);
    const [loading,setLoading] = useState(false);
    const {control,handleSubmit,formState:{errors}} = useForm({
        defaultValues:{
            ['First name']:'',
            ['Last name']:'',
            Email:'',
            Password:'',
        },
        resolver:zodResolver(Schema),
    });
    const champs = [{Name:'First name',Icon:CircleUser},{Name:'Last name',Icon:CircleUser},{Name:'Email',Icon:Mail},{Name:'Password',Icon:Lock}] as const;
  return (
    <View style={{width:width - rMS(40)}}>
                    <View style={{flexDirection:'row',justifyContent:'space-evenly',marginBottom:rMS(20)}}>
                            <TouchableOpacity style={{flexDirection:'row',gap:rMS(5),backgroundColor:buttonColor,paddingHorizontal:rMS(10),borderRadius:rMS(20),paddingVertical:rMS(5)}}>
                                <Image source={require('../images/Google_logo.png')} style={{width:rMS(20),height:rMS(20)}}/>
                                <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:'#fff'}}>Google</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={{flexDirection:'row',gap:5,backgroundColor:buttonColor,paddingHorizontal:10,borderRadius:20,paddingVertical:5}}>
                                <Image source={require('../images/Facebook_Logo.png')} style={{width:rMS(20),height:rMS(20)}}/>
                                <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:'#fff'}}>Facebook</Text>
                            </TouchableOpacity>
                    </View>
                    <View style={{width:width - rMS(40),position:'relative',justifyContent:'center',alignItems:'center',marginBottom:rMS(20)}}>
                            <View style={{position:'absolute',width:width - rMS(40),height:rMS(0.5),backgroundColor:'#fff'}}/>
                            <View style={{backgroundColor:backgroundcolor,paddingHorizontal:rMS(5)}}>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Or')}</Text>
                            </View>
                    </View>
                    <View style={{marginBottom:rMS(20)}}>
                    {
                        champs.map((el,index)=>{
                            return (
                                <View key={index} style={{marginBottom:errors[el.Name]?.message ? rMS(10) : rMS(20)}}>
                                <Controller
                                control={control}
                                name={el.Name}
                                render={({field:{onChange,value}})=>(
                                <>
                                <View style={{paddingHorizontal:rMS(5),borderBottomWidth:rMS(0.5),borderBottomColor:'#fff',flexDirection:'row',gap:rMS(5),alignItems:'center',marginBottom:rMS(5)}}>
                                    <el.Icon size={rMS(20)} color={primarycolor}/>
                                    <TextInput placeholder={el.Name} placeholderTextColor={'rgba(256,256,256,0.6)'} style={{width:'100%',fontSize:RFValue(12),fontFamily:poppinregular,color:'#fff',flex:1}} selectionColor={'#343448'} onChangeText={onChange} value={value} secureTextEntry={index === 3 && visiblePassword}/>
                                    {index === 3 && (
                                    <TouchableOpacity onPress={()=>setVisiblePassword(!visiblePassword)}>
                                        <Eye size={rMS(20)} color={primarycolor}/>
                                    </TouchableOpacity>
                                    )}
                                    </View>
                                            {errors[el.Name]?.message && (
                                                <Text style={{fontSize:RFValue(13),fontFamily:poppinregular,color:'red',opacity:0.9,transform:[{translateY:rMS(5)}]}}>{errors[el.Name]?.message}</Text>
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
                <View style={{justifyContent:'center',alignItems:'center',marginBottom:!textResultError ? rMS(40):rMS(20)}}>
                        <TouchableOpacity style={{width:width * 0.8,height:rMS(30),paddingVertical:rMS(2),backgroundColor:primarycolor,alignItems:'center',justifyContent:'center',borderRadius:rMS(20)}} disabled={loading} onPress={handleSubmit((data)=>{setLoading(true);Signup({data,setShowErrorDialog,scrollref,setTextResultError})})}>
                            {! loading ?<Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Next')}</Text> :  <ActivityIndicator color={'#fff'}/>}
                        </TouchableOpacity>
                </View>
                {
                    textResultError && (
                        <Text style={{fontSize:RFValue(13),fontFamily:poppinregular,color:'red',textAlign:'center',opacity:0.9,marginBottom:rMS(20)}}>{textResultError}</Text>
                    )
                }
                <View style={{flexDirection:'row',justifyContent:'center'}}>
                        <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'#fff'}}>{t('Already have an account ?')}</Text>
                        <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
                            <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:primarycolor}}>{t('Log in')}</Text>
                        </TouchableOpacity>
                </View>
    </View>

  );
};

export default FirstScreenSignUp;


//