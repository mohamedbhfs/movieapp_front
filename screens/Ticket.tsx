import { View, Text ,StyleSheet, Dimensions,Image, TouchableOpacity,ScrollView} from 'react-native';
import React, { useEffect, useState } from 'react';
import { backgroundcolor ,buttonColor,NoImageColor,poppinregular, poppinsemibold, poppinsmedium} from '../Constants/Constant';
import { rMS,rWid } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { Star } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../Redux/Store';
import { GetTickets } from '../functions/GetTickets';
import { TicketType } from '../Types/TicketType';
import { ActivityIndicator, PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const {width,height} = Dimensions.get('screen');
type props = NativeStackNavigationProp<ParametreScreen,'Home'>;
const Ticket = () => {
    const navigation = useNavigation<props>();
    const {Image_url,Last_name,First_name} = useSelector((state:RootState)=>state.PersonalInfosReducers);
    const {t} = useTranslation();
    const [type,setType] = useState('Available');
    const [tickets,setTickets] = useState<TicketType[]|null>(null);
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const insets = useSafeAreaInsets();
    const translatex = useDerivedValue(()=>{
        const translate = type === 'Available' ? '0%' : '100%';
        return translate;
    });
    const animatedStyle = useAnimatedStyle(()=>{
        return ({
            transform:[{translateX:withTiming(translatex.value)}],
        });
    });
    useEffect(()=>{
        GetTickets({setTickets,setShowErrorDialog});
    },[]);
    console.log(tickets);
  return (
    <PaperProvider>
    {tickets !== null && Last_name !== '' ? 
    (<View  style={[styles.Container,{paddingBottom:rMS(60),paddingTop:insets.top}]}>
        <View style={{width:'100%' ,flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:rMS(20)}}>
                <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff'}}>Ticket</Text>
                <View style={{width:rWid(0.12),height:undefined,aspectRatio:1,backgroundColor:Image_url!=='' ? 'transparent' : NoImageColor,justifyContent:'center',alignItems:'center',borderRadius:rWid(0.06)}}>
                        {
                         (Image_url !== '' ?
                            <Image source={{uri:Image_url}} style={{width:rWid(0.12),height:undefined,aspectRatio:1,borderRadius:rWid(0.06)}}/>
                            :
                            <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{First_name[0]}{Last_name[0]}</Text>
                         )}
                </View>
        </View>
        <View style={{flexDirection:'row',alignItems:'center',marginBottom:rMS(20),borderRadius:rMS(10),paddingVertical:rMS(4),paddingHorizontal:rMS(5),backgroundColor:buttonColor}}>
            <Animated.View style={[{position:'absolute',height:'100%',width:'50%',backgroundColor:'#393947',borderRadius:rMS(10),left:rMS(4)},animatedStyle]}/>
            <TouchableOpacity style={{flex:1}} onPress={()=>type !== 'Available' && setType('Available')}>
                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',textAlign:'center'}} >{t('Available')}</Text>
            </TouchableOpacity>
             <TouchableOpacity style={{flex:1}} onPress={()=>{type !== 'My ticket' && setType('My ticket')}}>
                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',textAlign:'center'}}>{t('My ticket')}</Text>
            </TouchableOpacity>
        </View>
        { type === 'Available' ?
          (
           <View>
            <View style={{flexDirection:'row',marginBottom:rMS(5)}}>
                <Text style={{fontSize:RFValue(16),fontFamily:poppinregular,color:'#fff'}}>Today </Text>
                <Text style={{fontSize:RFValue(16),fontFamily:poppinsemibold,color:'#fff'}}>Tickets</Text>
            </View>
            <ScrollView  contentContainerStyle={{gap:rMS(20)}} style={{}} showsVerticalScrollIndicator={false}>
                {
                    tickets.filter((e)=> e.Image_uri !== '' && e.Name !== 'Wonka').map((data,index)=>{
                        console.log(data);
                        return(
                             <TouchableOpacity key={index}  style={{padding:rMS(10),backgroundColor:buttonColor,borderRadius:rMS(20)}} onPress={()=>navigation.navigate('TicketDetails',data)}>
                                <View style={{position:'absolute',width:rWid(0.12),aspectRatio:1,borderRadius:rWid(0.06),backgroundColor:backgroundcolor,left:'50%',transform:[{translateX:'-50%'},{translateY:'-50%'}]}}/>
                                <View style={{position:'absolute',width:rWid(0.12),aspectRatio:1,borderRadius:rWid(0.06),backgroundColor:backgroundcolor,left:'50%',top:'100%',transform:[{translateX:'-50%'}]}}/>
                                <View style={{flexDirection:'row',gap:rMS(20),alignItems:'center'}}>
                                    <Image source={{uri:data.Image_uri}} style={{width:rWid(0.15),height:rWid(0.15) * (4 / 2)}}/>
                                    <View style={{gap:rMS(5)}}>
                                        <Text style={{fontSize:RFValue(14),fontFamily:poppinsemibold,color:'#fff'}}>{data.Name}</Text>
                                        <View style={{flexDirection:'row',gap:rMS(20)}}>
                                            <Star size={rMS(20)} color={'gold'}/>
                                            <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:'gold'}}>{data.Evaluation}</Text>
                                        </View>
                                        <Text style={{fontSize:RFValue(12),fontFamily:poppinsmedium,color:'#fff'}}>{data.Producer}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        );
                    })
                }
            </ScrollView>
        </View> 
        ) :
        (
            <View>
            </View>
        )
        }
    </View>):(
        <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:backgroundcolor}}>
            <ActivityIndicator color='#fff' size={rMS(25)} />
        </View>
    )}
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
export default Ticket;

