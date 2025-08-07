import { View, Text, Dimensions, TouchableOpacity,Image, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { rMS } from '../functions/moderatescale';
import { backgroundcolor, filterColor, linearColor, NoImageColor, poppinregular, poppinsmedium, primarycolor } from '../Constants/Constant';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RFValue } from 'react-native-responsive-fontsize';
import { ArrowRight, Globe, Mail, PencilLine, User,UserPlus } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PaperProvider } from 'react-native-paper';
import DialogUpload from '../components/DialogUpload';
import { Controller,useForm } from 'react-hook-form';
import { UpdatePersonalInfo } from '../functions/UpdatePersonalInfo';
import DialogError from '../components/DialogError';
import { useNavigation } from '@react-navigation/native';
import { ParametreScreen } from '../Types/ParametreScreen';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../Redux/Store';
import Share from 'react-native-share';
import ModalLogout from '../components/ModalLogout';
const {height,width} = Dimensions.get('screen');
const champs = ['First Name','Last Name'] as const;
const onSubmit = (data:{'First Name':string,'Last Name':string},setEnabledTextInput:React.Dispatch<React.SetStateAction<boolean>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>)=>{
       //verife si les donnes sont les donnes intiales
        //si les donnes sont deffirentes
        UpdatePersonalInfo({First_Name:data['First Name'],Last_Name:data['Last Name'],setShowErrorDialog});
        setEnabledTextInput(false);
     };
type props = NativeStackNavigationProp<ParametreScreen,'Setting'>;
const Setting = () => {
    const {Image_url,First_name,Last_name,Email} = useSelector((state:RootState)=>state.PersonalInfosReducers);
    const navigation = useNavigation<props>();
    const insets = useSafeAreaInsets();
    const [visibleDialogUpload,setVisibleDialogUpload] = useState(false);
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
    const {control,handleSubmit,reset} = useForm({
        defaultValues:{
            'First Name':First_name,
            'Last Name' :Last_name,
        },
    });
    useEffect(()=>{
        if(First_name && Last_name) {
            reset({
                'First Name':First_name,
                'Last Name':Last_name,
            });
        }
    },[First_name,Last_name,reset]);
    const [enabledTextInput,setEnabledTextInput] = useState(false);
    const FirstChampRef = useRef<TextInput>(null);
  return (
    <PaperProvider>
        {Last_name !== ''   ?   (
        <View style={[styles.Container,{paddingTop:insets.top}]}>
            <ScrollView>
                    <View style={{justifyContent:'center',alignItems:'center',paddingTop:rMS(20),gap:rMS(5),marginBottom:rMS(20)}}>
                            <View style={{backgroundColor:NoImageColor,width:rMS(80),aspectRatio:1,borderRadius:rMS(40),justifyContent:'center',alignItems:'center',borderWidth:rMS(2),borderColor:'#fff'}}>
                                {Image_url === '' ? <Text style={{fontSize:RFValue(24),fontFamily:poppinregular,color:'#fff'}}>{First_name[0]}{Last_name[0]}</Text> :
                                <Image source={{uri:Image_url}} style={{width:rMS(80),aspectRatio:1,height:undefined,borderRadius:rMS(40),borderWidth:rMS(2),borderColor:'#fff'}}/>
                                }
                                <TouchableOpacity style={{position:'absolute',left:'85%',top:'85%',width:rMS(30),aspectRatio:1,borderRadius:rMS(10),backgroundColor:'#fff',justifyContent:'center',alignItems:'center',transform:[{translateX:'-50%'},{translateY:'-50%'}]}} onPress={()=>setVisibleDialogUpload(true)}>
                                    <PencilLine size={20}/>
                                </TouchableOpacity>
                            </View>
                            <View style={{justifyContent:'center',alignItems:'center'}}>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{First_name} {Last_name}</Text>
                                <Text  style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'rgba(255,255,255,0.6)'}}>{Email}</Text>
                            </View>
                    </View>
                    <View style={{gap:rMS(20),marginBottom:rMS(40)}}>
                            <View style={{paddingHorizontal:rMS(20),paddingVertical:rMS(10),borderRadius:rMS(20),backgroundColor:filterColor}}>
                                <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:rMS(10)}}>
                                    <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Profil info</Text>
                                    {!enabledTextInput ?
                                    (<TouchableOpacity onPress={()=>{
                                        FirstChampRef.current?.focus();
                                        setEnabledTextInput(true);
                                    }}>
                                        <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Edit</Text>
                                    </TouchableOpacity>) :
                                    (
                                        <TouchableOpacity onPress={handleSubmit((data)=>onSubmit(data,setEnabledTextInput,setShowErrorDialog))}>
                                            <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Save</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                                {champs.map((champ,index)=>{
                                    return(
                                        <Controller
                                        key={index}
                                        control={control}
                                        name={champ}
                                        rules={{required:true}}
                                        render={({field:{onChange,value}})=>(
                                            <View style={{flexDirection:'row',gap:rMS(20),marginBottom:rMS(5)}}>
                                                <User size={rMS(30)} color={'#fff'}/>
                                                <View style={{}}>
                                                    <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:"rgba(255,255,255,0.8)" }}>{champ}</Text>
                                                    <TextInput ref={index === 0 ? FirstChampRef : undefined} style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:"#fff",paddingVertical:0 }} selectionColor={'rgba(255,255,255,0.8)'} value={value} onChangeText={onChange} editable={enabledTextInput}/>
                                                </View>
                                            </View>
                                        )}
                                        />
                                    );
                                })}
                            </View>
                            <TouchableOpacity style={{flexDirection:'row',gap:rMS(20)}}>
                                <Mail size={rMS(25)} color={primarycolor}/>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Email</Text>
                                <View style={{flex:1,alignItems:'flex-end'}}>
                                        <ArrowRight size={25} color={'#fff'} style={{}}/>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={{flexDirection:'row',gap:rMS(20)}} onPress={()=>navigation.navigate('ChangePassword')}>
                                <Mail size={rMS(25)} color={primarycolor}/>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Password</Text>
                                <View style={{flex:1,alignItems:'flex-end'}}>
                                    <ArrowRight size={25} color={'#fff'} style={{}}/>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={{flexDirection:'row',gap:rMS(20)}}>
                                <Globe size={rMS(25)} color={primarycolor}/>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Langage</Text>
                                <View style={{flex:1,alignItems:'flex-end'}}>
                                        <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'#fff'}}>English(us)</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={()=>Share.open({
                                message:'Download This App',
                                url: 'https://movieapp.net',
                            })}>
                                <LinearGradient start={{x:0,y:0}} end={{x:1,y:0}} colors={linearColor} style={{padding:rMS(10),borderRadius:rMS(20),flexDirection:'row',justifyContent:'flex-start',alignItems:'center',gap:rMS(20)}} >
                                    <UserPlus size={30} color={'#fff'} />
                                    <View>
                                        <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>Invite Your Friends</Text>
                                        <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'#fff'}}>Add more friends to your community</Text>
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>
                    </View>
                    <ModalLogout setShowErrorDialog={setShowErrorDialog}/>
            </ScrollView>
        </View>) : (
            <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:backgroundcolor}}>
                <ActivityIndicator color='#fff' size={rMS(25)} />
            </View>
        )}
        <DialogUpload setVisibleDialogUpload={setVisibleDialogUpload} visibleDialogUpload={visibleDialogUpload} dispatch={dispatch}/>
        <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
    </PaperProvider>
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
export default Setting;
