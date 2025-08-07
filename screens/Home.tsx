import { View, Text ,StyleSheet,Dimensions,Image,TextInput, TouchableOpacity, ScrollView} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { backgroundcolor, buttonColor, filterColor, NoImageColor, poppinregular, poppinsemibold, poppinsmedium } from '../Constants/Constant';
import { Earth, Search, TvMinimalPlay } from 'lucide-react-native';
import CardFilm from '../components/CardFilm';
import { useSharedValue } from 'react-native-reanimated';
import { RFValue } from 'react-native-responsive-fontsize';
import { rHei, rMS, rWid } from '../functions/moderatescale';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { FindMovies } from '../functions/FindMovies';
import { DataTuple, DataType } from '../Types/DataType';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../Redux/Store';
import CustomfilterWrapper from '../components/CustomfilterWrapper';
const {height,width} = Dimensions.get('screen');
type props = NativeStackNavigationProp<ParametreScreen,'Home'>;
const Home = () => {
    const inset = useSafeAreaInsets();
    const navigation = useNavigation<props>();
    const [watched,setwacthed] = useState(false);
    const scrollX = useSharedValue<number>(0);
    const {t} = useTranslation();
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const [data,setData] = useState<DataType|null>(null);
    const {Last_name,Image_url,First_name} = useSelector((state:RootState)=>state.PersonalInfosReducers);
    const scrollRef = useRef<ScrollView>(null);
    console.log(data);
    useEffect(()=>{
            FindMovies({setShowErrorDialog,Categories:[],Times:[],Durations:[],setData});
    },[]);
    useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ x: 0, animated: false});
      scrollX.value = 0;
    }
  }, [data,scrollX]);
  return (
    <>
    <PaperProvider>
        { data !== null && Last_name !== '' ? (<>
        <View style={[styles.Container,{paddingTop:inset.top}]}>
            <View style={{width:'100%' ,flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:rMS(20)}}>
                <View style={{}}>
                    <View style={{flexDirection:'row',borderRadius:rMS(20)}}>
                        <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff'}}>{t('Hello')}</Text>
                        <Text style={{fontSize:RFValue(18),fontFamily:poppinsemibold,color:'#fff'}}> {Last_name}!</Text>
                    </View>
                     <Text style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'rgba(256,256,256,0.6)'}}>{t('Book your favorite movie')}</Text>
                </View>
                <View style={{width:rWid(0.12),height:rWid(0.12),backgroundColor:Image_url!=='' ? 'transparent' : NoImageColor,justifyContent:'center',alignItems:'center',borderRadius:rWid(0.06)}}>
                    {
                        Image_url !== '' ?
                        <Image source={{uri:Image_url}} style={{width:rWid(0.12),height:rWid(0.12),borderRadius:rWid(0.06)}}/>
                        :
                        <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{First_name[0]}{Last_name[0]}</Text>
                    }
                </View>
            </View>
            <View  style={{borderRadius:rMS(10),paddingHorizontal:rMS(10),marginBottom:rMS(10),height:rHei(0.05),flexDirection:'row',gap:rMS(10),alignItems:'center',backgroundColor:buttonColor}}>
                    <Search size={20} color={'#fff'}/>
                    <TextInput  style={{fontSize:RFValue(12),fontFamily:poppinregular,color:'#fff',flex:1,textAlignVertical: 'center',paddingVertical:0}} selectionColor={'#f1f1f1'}/>
            </View>
            <View style={{marginBottom:rMS(10)}}>
                <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>Filters</Text>
                <View style={{flexDirection:'row',paddingHorizontal:rMS(10),justifyContent:'space-between'}}>
                    <CustomfilterWrapper setData={setData} setShowErrorDialog={setShowErrorDialog}/>
                    <View style={{alignItems:'center',width:rWid(0.18)}}>
                        <TouchableOpacity style={{width:rWid(0.13),aspectRatio:1,borderRadius:rMS(10),backgroundColor:filterColor,justifyContent:'center',alignItems:'center',marginBottom:rMS(5)}}>
                            <Earth size={rMS(20)} color={'#fff'}/>
                        </TouchableOpacity>
                        <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:!watched ? 'rgba(256,256,256,0.6)' : '#fff',textAlign:'center',}}>{t('Language')}</Text>
                    </View>
                    <View style={{alignItems:'center',width:rWid(0.18)}}>
                        <TouchableOpacity style={{width:rWid(0.13),aspectRatio:1,borderRadius:rMS(10),backgroundColor:filterColor,justifyContent:'center',alignItems:'center',marginBottom:rMS(5)}} onPress={()=>setwacthed(!watched)}>
                            <TvMinimalPlay size={25} color={'#fff'}/>
                        </TouchableOpacity>
                        <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:!watched ? 'rgba(256,256,256,0.6)' : '#fff',textAlign:'center'}}>{t('Watched')}</Text>
                    </View>
                </View>
            </View>
            <View style={{gap:rMS(10),flex:1}}>
                <View style={{flexDirection:'row'}}>
                    <Text style={{fontSize:RFValue(16),fontFamily:poppinregular,color:'#fff'}}>Featured </Text>
                    <Text style={{fontSize:RFValue(16),fontFamily:poppinsemibold,color:'#fff'}}>Movies</Text>
                </View>
                <View style={{flex:1}}>
                    <ScrollView ref={scrollRef} pagingEnabled snapToInterval={width / 3 + rMS(16)} horizontal style={{}} showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:rMS(16),paddingRight:width / 2 - width / 6 - rMS(10)}} onScroll={(e)=>{scrollX.value = e.nativeEvent.contentOffset.x}}>
                       {data.map((info:DataTuple,index:number)=>{
                            return (<CardFilm key={index} index={index} info={info} scrollX={scrollX} navigation={navigation}/>);
                        })}
                    </ScrollView>
                </View>
            </View>
        </View>
        </>):
        (
            <View style={{flex:1,backgroundColor:backgroundcolor,alignItems:'center',justifyContent:'center'}}>
                <ActivityIndicator color="#fff" size={rMS(25)} />
            </View>
        )}
     <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog} />
    </PaperProvider>
    </>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:rMS(10),
        paddingBottom:rMS(60),
        width:width,
        height:height,
        backgroundColor:backgroundcolor,
    },
});
export default Home;
