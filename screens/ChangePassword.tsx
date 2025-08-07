import { View, TouchableOpacity,StyleSheet, Dimensions,Text ,TextInput, ActivityIndicator} from 'react-native';
import React , {useState} from 'react';
import { ArrowLeft } from 'lucide-react-native';
import { backgroundcolor ,filterColor,poppinregular, poppinsmedium, primarycolor} from '../Constants/Constant';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { rMS } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { useTranslation } from 'react-i18next';
import { Controller,useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Schema } from '../Types/ChangePasswordSchema';
import z from 'zod';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { UpdatePassword } from '../functions/UpdatePassword';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import DialogPasswordChanged from '../components/DialogPasswordChanged';
const {width,height} = Dimensions.get('screen');
const champs = ['Current password','New password','Confirm new password'] as const;
const onSubmit = ({data,setTextResultError,setShowErrorDialog,setShowPasswordUpdatedDialog,setLoading}:{data:{'Current password':string,'New password':string,'Confirm new password':string},setTextResultError:React.Dispatch<React.SetStateAction<string|null>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,setShowPasswordUpdatedDialog:React.Dispatch<React.SetStateAction<boolean>>,setLoading:React.Dispatch<React.SetStateAction<boolean>>})=>{
    UpdatePassword({Current_Password:data['Current password'],New_Password:data['New password'],setTextResultError,setShowErrorDialog,setShowPasswordUpdatedDialog,setLoading});
};
type FormData = z.infer<typeof Schema>;
type props =NativeStackNavigationProp<ParametreScreen,'ChangePassword'>;
const ChangePassword = () => {
    const navigation = useNavigation<props>();
    const insets = useSafeAreaInsets();
    const {t} = useTranslation();
    const [textResultError,setTextResultError] = useState<string|null>(null);
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const [showPasswordUpdatedDialog,setShowPasswordUpdatedDialog] = useState(false);
    const [loading,setLoading] = useState(false);
    const {control,handleSubmit,formState:{errors}} = useForm<FormData>({
        resolver:zodResolver(Schema),
        defaultValues:{
            'Current password':'',
            'New password':'',
            'Confirm new password':'',
        },
    });
  return (
    <PaperProvider>
        <View style={[styles.Container,{paddingTop:insets.top}]}>
        <View style={{position:'relative',marginBottom:rMS(150)}}>
                <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff',position:'absolute',left:'50%',transform:[{translateX:'-50%'}]}}>{t('Set Password')}</Text>
                <TouchableOpacity style={{width:rMS(35),aspectRatio:1,borderRadius:rMS(20),justifyContent:'center',alignItems:'center',backgroundColor:filterColor}} onPress={()=>navigation.pop()}>
                    <ArrowLeft size={rMS(20)} color={'#fff'}/>
                </TouchableOpacity>
        </View>
        <View style={{gap:rMS(20),marginBottom:rMS(50)}}>
            {
                champs.map((champ,index)=>{
                    return (
                        <View key={index}>
                            <Controller
                                name={champ}
                                control={control}
                                render={({field:{onChange,value}})=>(
                                    <>
                                    <View style={{paddingHorizontal:rMS(5),borderBottomWidth:rMS(0.5),borderBottomColor:'#fff',flexDirection:'row',alignItems:'center',marginBottom:rMS(5)}}>
                                        <TextInput placeholder={champ} placeholderTextColor={'rgba(256,256,256,0.6)'} style={{width:'100%',fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff',flex:1}} selectionColor={'#343448'} onChangeText={(text)=>{if(textResultError){setTextResultError(null);} onChange(text);}}  secureTextEntry={true} value={value ?? ''}/>
                                    </View>
                                    {errors[champ]?.message && (
                                    <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'red',opacity:0.9,transform:[{translateY:rMS(5)}]}}>{errors[champ]?.message}</Text>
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
        <TouchableOpacity style={{paddingHorizontal:rMS(10),paddingVertical:rMS(2),borderRadius:rMS(20),backgroundColor:primarycolor,marginBottom:textResultError ? rMS(20) : 0,height:rMS(30)}} onPress={handleSubmit((data)=>onSubmit({data,setShowErrorDialog,setTextResultError,setShowPasswordUpdatedDialog,setLoading}))}>
            {!loading ? <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',textAlign:'center'}}>{t('Update')}</Text> : <ActivityIndicator color={'#fff'}/>}
        </TouchableOpacity>
        {
            textResultError && (
                <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'red',textAlign:'center',opacity:0.9,transform:[{translateY:rMS(5)}]}}>{textResultError}</Text>
            )
        }
        </View>
    <DialogError  setShowErrorDialog={setShowErrorDialog} ShowErrorDialog={ShowErrorDialog}/>
    <DialogPasswordChanged navigation={navigation} showPasswordUpdatedDialog={showPasswordUpdatedDialog} />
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
export default ChangePassword;
