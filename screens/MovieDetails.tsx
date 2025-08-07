import { View, Image, Dimensions ,Text, ScrollView,TouchableOpacity,AppState} from 'react-native';
import React, { useState,useRef, useEffect} from 'react';
import { backgroundcolor, buttonColor, filterColor, poppinregular, poppinsemibold, poppinsmedium } from '../Constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';
import {  rMS, rWid } from '../functions/moderatescale';
import { Clock7, Star,Play ,ArrowLeft} from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { ParametreScreen } from '../Types/ParametreScreen';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import VideoComponent from '../components/VideoComponent';
import { SavePauseTimeToDB } from '../functions/SavePauseTimeToBdd';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BlurView } from '@react-native-community/blur';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../Redux/Store';

const {width} = Dimensions.get('screen');
type props = RouteProp<ParametreScreen,'MovieDetails'>;
dayjs.extend(duration);
type screenProps = NativeStackNavigationProp<ParametreScreen,'MovieDetails'>;
const MovieDetails = () => {
    const navigation = useNavigation<screenProps>();
    const insets = useSafeAreaInsets();
    const {t} = useTranslation();
    const {info} = useRoute<props>().params;
    const dur = dayjs.duration(info.Duration, 'seconds');
    const formatted = dayjs(info.Release_date).format('MMMM D, YYYY');
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const [startVideo,setStartVideo] = useState(false);
    const [paused,setPaused] = useState<boolean>(false);
    const lastKnownTime = useRef(0);
    const LastTimeSavedBdd = useRef(0);
    const [isTransitioning,setIsTransitioning] = useState(true);
    const dispatch = useDispatch<AppDispatch>();
    useFocusEffect(
        React.useCallback(()=>{
            return async()=>{
                setPaused(true);
                SavePauseTimeToDB(lastKnownTime.current,LastTimeSavedBdd,info,dispatch);
            };
        },[info,dispatch])
    );
    useEffect(()=>{
        const subscription = AppState.addEventListener('change', (nextAppState) => {
        if (nextAppState === 'background') {
        setPaused(true);
        SavePauseTimeToDB(lastKnownTime.current,LastTimeSavedBdd,info,dispatch);
        }});
        return () => subscription.remove();
   },);
   useEffect(()=>{
     const unsubscribeStart = navigation.addListener('transitionStart', () => {
        setIsTransitioning(true);
    });

    const unsubscribeEnd = navigation.addListener('transitionEnd', () => {
        setIsTransitioning(false);
    });
    return () => {
        unsubscribeStart();
        unsubscribeEnd();
    };
   },[navigation]);
  return (
    <PaperProvider>
        <View style={{backgroundColor:backgroundcolor,flex:1,paddingTop:insets.top - rMS(10)}}>
             <TouchableOpacity style={{width:rMS(35),aspectRatio:1,borderRadius:rMS(20),justifyContent:'center',alignItems:'center',backgroundColor:filterColor,position:'absolute',top:insets.top,left:'2%',zIndex:100}} onPress={()=>navigation.pop()}>
                <ArrowLeft size={rMS(20)} color={'#fff'}/>
            </TouchableOpacity>
                {!startVideo ?
                (<View style={{marginBottom:rMS(20)}}>
                    <Image source={{uri:info.Image_uri}} style={{width:width,height:undefined,aspectRatio:16 / 9}}/>
                    {!isTransitioning &&
                    <View style={{position:'absolute',borderRadius:rMS(25),overflow:'hidden',top:'50%',left:'50%',width:rMS(50),height:rMS(50),transform:[{translateX:'-50%'},{translateY:'-50%'}]}}>
                        <TouchableOpacity style={{flex:1}} onPress={()=>setStartVideo(true)}>
                            <BlurView style={{flex:1,justifyContent:'center',alignItems:'center'}}  blurAmount={20} blurType="light"/>
                             <Play size={rMS(25)} color={'#fff'} style={{position:'absolute',left:'50%',top:'50%',transform:[{translateX:'-50%'},{translateY:'-50%'}]}}/>
                        </TouchableOpacity>
                    </View>}
                </View>) :
                <VideoComponent lastKnownTime={lastKnownTime} LastTimeSavedBdd={LastTimeSavedBdd} info={info} paused={paused} setPaused={setPaused}/>
                }
            <ScrollView style={{marginBottom:insets.bottom}}>
                <View style={{paddingHorizontal:rMS(10)}}>
                    <Text style={{fontSize:RFValue(20),fontFamily:poppinsemibold,color:'#fff'}}>{info.Name}</Text>
                    <View style={{flexDirection:'row',justifyContent:"space-between",marginBottom:rMS(10)}}>
                        <View style={{flexDirection:'row',gap:rMS(10)}}>
                                <Clock7 size={20} color={'rgba(255,255,255,0.6)'}/>
                                <Text style={{fontSize:RFValue(10),fontFamily:poppinsmedium,color:'rgba(255,255,255,0.6)'}}>{dur.hours() !== 0 && `${dur.hours()} hours`} {`${dur.minutes()} minutes`}</Text>
                        </View>
                        <View style={{flexDirection:'row',gap:rMS(10)}}>
                                <Star size={20} color={'gold'}/>
                                <Text style={{fontSize:RFValue(10),fontFamily:poppinsmedium,color:'gold'}}>8.7</Text>
                        </View>
                    </View>
                    <View style={{width:'100%',height:rMS(1),marginBottom:rMS(10)}}/>
                    <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:rMS(20)}}>
                            <View style={{flex:1}}>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Release date')}</Text>
                                <Text style={{fontSize:RFValue(10),fontFamily:poppinsmedium,color:'rgba(255,255,255,0.6)'}}>{formatted}</Text>
                            </View>
                            <View style={{flex:1}}>
                                <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>{t('Category')}</Text>
                                <View style={{flexDirection:'row',gap:rMS(5),flexWrap:'wrap'}}>
                                    {
                                        info.Categories.map(({Name},index)=>{
                                            return (<LinearGradient key={index} start={{x:0,y:0}} end={{x:1,y:0}} locations={[0,1]} colors={['rgba(255,255,255,0.6)',backgroundcolor]} style={{padding: rMS(1), borderRadius: rMS(10)}}>
                                                <View style={{paddingVertical:rMS(2),paddingHorizontal:rMS(10),backgroundColor:buttonColor,borderRadius:rMS(10)}}>
                                                        <Text style={{fontSize:RFValue(10),fontFamily:poppinsmedium,color:'#fff'}}>{Name}</Text>
                                                </View>
                                            </LinearGradient>);
                                        })
                                    }
                                </View>
                            </View>
                    </View>
                    <View style={{width:'100%',height:rMS(1),backgroundColor:'rgba(255,255,255,0.5)',marginBottom:rMS(10)}}/>
                    <View style={{marginBottom:rMS(10)}}>
                            <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>Cast</Text>
                            <View style={{flexDirection:'row',justifyContent:'space-between',flexWrap:'wrap'}}>
                                {
                                    info.Actors && info.Actors.map((inf,index)=>{
                                        return (
                                            <View key={index} style={{alignItems:'center',gap:rMS(5),justifyContent:'center',width:'25%'}}>
                                                <Image source={{uri:inf.Image_uri}} style={{width:rWid(0.15),height:undefined,aspectRatio:1,borderRadius:rWid(0.1)}}/>
                                                <View style={{alignItems:'center'}}>
                                                    <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'#fff'}}>{inf.First_name} {inf.Last_name}</Text>
                                                    <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'rgba(255,255,255,0.6)',textAlign:'center'}}>{inf.Name_in_movie}</Text>
                                                </View>
                                            </View>
                                        );
                                    })
                                }
                            </View>
                    </View>
                    <View>
                            <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>{t('Synopsis')}</Text>
                            <Text style={{fontSize:RFValue(10),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>{info.Synopses.length > 1 ? info.Synopses[0].Synopsis : 'April 1945. As the Allies make their final push into Nazi Germany, a battle-hardened army sergeant named Don “Wardaddy” Collier commands a Sherman tank and its five-man crew on a deadly mission behind enemy lines. Outnumbered and outgunned, the men face overwhelming odds in their heroic attempt to strike at the heart of Nazi Germany'}</Text>
                    </View>
                </View>
        </ScrollView>
        </View>
        <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
    </PaperProvider>
  );
};

export default MovieDetails;
