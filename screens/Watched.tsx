import { View, Text ,StyleSheet, Dimensions,Image, ScrollView, TouchableOpacity, ActivityIndicator} from 'react-native';
import React, { useEffect, useState } from 'react';
import { rHei, rMS ,rWid} from '../functions/moderatescale';
import { backgroundcolor, buttonColor, NoImageColor, poppinregular, poppinsmedium, primarycolor } from '../Constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import { GetFilmWatched } from '../functions/GetFilmWatched';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../Redux/Store';
import { WatchedDataType } from '../Types/DataType';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
dayjs.extend(duration);
const {width,height} = Dimensions.get('screen');
type props = NativeStackNavigationProp<ParametreScreen,'Watched'>;
const Watched = () => {
    const navigation = useNavigation<props>();
    const {t} = useTranslation();
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const {Image_url,Last_name,First_name} = useSelector((state:RootState)=>state.PersonalInfosReducers);
    const dispatch = useDispatch<AppDispatch>();
    const data:(WatchedDataType[]) = useSelector((state:RootState)=>state.WatchedMoviesReducers);
    const [firstGet,setFirstGet] = useState(false);
    const insets = useSafeAreaInsets();
    useEffect(()=>{
        GetFilmWatched({dispatch,setShowErrorDialog,setFirstGet});
    },[dispatch]);
  return (
    <PaperProvider>
        {(firstGet !== false) && (Last_name !== '') ?
        (<View style={[styles.Container,{paddingTop:insets.top}]}>
            <View style={{width:'100%' ,flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:rMS(20)}}>
                    <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff'}}>{t('Watched')}</Text>
                    <View style={{width:rWid(0.12),height:undefined,aspectRatio:1,backgroundColor:Image_url!=='' ? 'transparent' : NoImageColor,justifyContent:'center',alignItems:'center',borderRadius:rWid(0.06)}}>
                        {
                        (Image_url !== '' ?
                            <Image source={{uri:Image_url}} style={{width:rWid(0.12),height:undefined,aspectRatio:1,borderRadius:rWid(0.06)}}/>
                            :
                            <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{First_name[0]}{Last_name[0]}</Text>
                        ) }
                    </View>
            </View>
            <View style={{flex:1}}>
                {data.length > 0 ? (
                    <ScrollView contentContainerStyle={{gap:rMS(20)}}>
                        {data.some((e)=>e.Today === true) &&
                            (<View>
                                <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(20)}}>{t('Today')}</Text>
                                <View style={{gap:rMS(10)}}>
                                        {data.filter((e)=>e.Today === true).map((info,index)=>{
                                            const dur = dayjs.duration(info.Duration,'second');
                                            return (
                                            <TouchableOpacity style={{gap:rMS(10)}} key={index} onPress={()=>navigation.push('MovieDetails',{info:{id:info.id,Name:info.Name,Release_date:info.Release_date,Duration:info.Duration,Image_uri:info.Image_uri,Video_uri:info.Video_uri,Synopses:info.Synopses,Categories:info.Categories,Pausetime:info.Pausetime,Today:info.Today,Actors:info.Actors}})}>
                                                <View style={{flexDirection:'row',gap:rMS(10)}}>
                                                    <Image source={{uri:info.Image_uri}} style={{width:rWid(0.30),height:undefined,aspectRatio:5 / 3,borderRadius:rMS(10)}}/>
                                                    <View>
                                                        <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{info.Name}</Text>
                                                        <View style={{flexDirection:'row',gap:rMS(10)}}>
                                                            <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'rgba(256,256,256,0.6)'}}>{dur.hours() !== 0 && `${dur.hours()} hours`} {`${dur.minutes()} minutes`}</Text>
                                                        </View>
                                                        <View style={{flexDirection:'row'}}>
                                                            <View style={{height:rHei(0.004),width:rWid(0.5 * info.Pausetime / info.Duration),backgroundColor:primarycolor}}/>
                                                            <View style={{height:rHei(0.004),width:rWid(0.5 - (0.5 * info.Pausetime / info.Duration)),backgroundColor:buttonColor}}/>
                                                        </View>
                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                            );
                                        })}
                                </View>
                        </View>)
                        }
                    {data.some((e)=>e.Today === false) &&
                            (<View>
                                <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(20)}}>{t('Yesterday')}</Text>
                                <View style={{gap:rMS(10)}}>
                                {data.filter((e)=>e.Today === false).map((info,index)=>{
                                    const dur = dayjs.duration(info.Duration,'second');
                                    return (
                                    <TouchableOpacity style={{gap:rMS(10)}} key={index} onPress={()=>navigation.push('MovieDetails',{info:info})}>
                                        <View style={{flexDirection:'row',gap:rMS(10)}}>
                                            <Image source={{uri:info.Image_uri}} style={{width:rWid(0.30),height:undefined,aspectRatio:5 / 3,borderRadius:rMS(10)}}/>
                                            <View>
                                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{info.Name}</Text>
                                                <View style={{flexDirection:'row',gap:rMS(10)}}>
                                                    <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'rgba(256,256,256,0.6)'}}>{dur.hours() !== 0 && `${dur.hours()} hours`} {`${dur.minutes()} minutes`}</Text>
                                                </View>
                                                <View style={{flexDirection:'row'}}>
                                                    <View style={{height:rHei(0.004),width:rWid(0.5 * info.Pausetime / info.Duration),backgroundColor:primarycolor}}/>
                                                    <View style={{height:rHei(0.004),width:rWid(0.5 - (0.5 * info.Pausetime / info.Duration)),backgroundColor:buttonColor}}/>
                                                </View>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                    );
                                })}
                                </View>
                        </View>)
                        }
                </ScrollView>) :
                (<View style={{marginTop:rMS(50),justifyContent:'center',alignItems:'center'}}>
                    <View style={{width:rWid(0.75),aspectRatio:1 / 2,alignItems:'center',paddingHorizontal:rMS(10)}}>
                        <Image source={require('../images/NotResult.jpg')} style={{width:rWid(0.75),height:undefined,aspectRatio:1 / 2,borderRadius:rMS(20),position:'absolute'}}/>
                        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
                            <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff',textAlign:'center'}}>{t('No Movies Watched yet')}</Text>
                            <Text style={{fontSize:RFValue(15),fontFamily:poppinregular,color:'rgba(256,256,256,0.6)',textAlign:'center',marginBottom:rMS(40)}}>{t('Start watching your favorite movies')}</Text>
                            <TouchableOpacity onPress={()=>navigation.navigate('Home')}>
                                <LinearGradient colors={['#431C81','#4E69AD','#9B4AAB']} start={{x:0,y:0}} end={{x:1,y:0}} style={{paddingVertical:rMS(2),borderRadius:rMS(10),width:rWid(0.75) * 0.8}}>
                                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,textAlign:'center',color:'#fff'}}>{t('Watch now')}</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                )}
        </View>
        </View>)
         : (
                   <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:backgroundcolor}}>
                        <ActivityIndicator color="#fff" size={rMS(25)} />
                    </View>
            )}
        <DialogError setShowErrorDialog={setShowErrorDialog} ShowErrorDialog={ShowErrorDialog}/>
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
export default Watched;
