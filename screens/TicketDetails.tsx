import { View, Text ,StyleSheet, Dimensions, TouchableOpacity, ScrollView} from 'react-native';
import React, { useEffect, useState } from 'react';
import { RFValue } from 'react-native-responsive-fontsize';
import { poppinregular,backgroundcolor, buttonColor, reserved, primarycolor, linearColor, poppinsmedium } from '../Constants/Constant';
import { rMS, rWid } from '../functions/moderatescale';
import { Armchair, ArrowLeft, Clock7, Ticket } from 'lucide-react-native';
import { CalculateWidthSet } from '../functions/CalculateWidthSet';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';
import { SelectRow } from '../functions/SelectRow';
import { useTranslation } from 'react-i18next';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { ParametreScreen } from '../Types/ParametreScreen';
import { TicketType } from '../Types/TicketType';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const {height,width} = Dimensions.get('screen');
type Routeprops =RouteProp<ParametreScreen,'TicketDetails'>;
type props = NativeStackNavigationProp<ParametreScreen,'TicketDetails'>;
const TicketDetails = () => {
    const insets = useSafeAreaInsets();
  const route = useRoute<Routeprops>();
  const data : TicketType = route.params;
  const {t} = useTranslation();
  const [widthSet,setWidthSet] = useState<number|null>(null);
  const [selected,setSelected] = useState<{id:number,Id_row:number,Place:number,Price:number}[]>([]);
  const navigation = useNavigation<props>();
  useEffect(()=>{
    const maxNbr = data.Rows.reduce((acc,curr)=>{
    return curr.Seats.length > acc ? curr.Seats.length : acc;
    },0);
    setWidthSet(Math.min(CalculateWidthSet(maxNbr),rMS(30)));
  },[data.Rows]);
  const translateY = useDerivedValue(()=>{
    return selected.length > 0 ? 0 : height * 0.5;
  });
  const animatedStyle = useAnimatedStyle(()=>{
    return({
        transform:[{
            translateY:withTiming(translateY.value,{duration:500}),
        }],
    });
  },[]);
  const AnimatedLinear = Animated.createAnimatedComponent(LinearGradient);
  return (
        <View style={[styles.Container,{paddingTop:insets.top}]}>
        <View style={{width:'100%' ,flexDirection:'row',justifyContent:'center',alignItems:'center',marginBottom:rMS(60),paddingHorizontal:rMS(10)}}>
                   <TouchableOpacity style={{width:rMS(35),aspectRatio:1,borderRadius:rMS(17.5),backgroundColor:buttonColor,justifyContent:'center',alignItems:'center'}} onPress={()=>navigation.pop()}>
                       <ArrowLeft size={rMS(25)} color={'#fff'}/>
                   </TouchableOpacity>
                   <View style={{flex:1}}>
                       <Text style={{fontSize:RFValue(18),fontFamily:poppinregular,color:'#fff',textAlign:'center'}}>{t('Chose Seats')}</Text>
                   </View>
        </View>
        {
          widthSet &&  (
        <ScrollView style={{paddingHorizontal:rMS(10),marginBottom:selected.length > 0 ? height*0.4 : 0}}>
            <View style={{gap:rMS(20),marginBottom:rMS(20)}}>
                {data.Rows.map((info,index)=>{
                    return !info.Separate ?
                    (
                        <View style={{justifyContent:'center',flexDirection:'row'}} key={index}>
                            {
                                info.Seats.map((el,ind)=>{
                                     return el.Available === 0 ?
                                    (<Armchair key={ind} size={widthSet} color={reserved}/>) :
                                    (
                                        <TouchableOpacity key={ind} onPress={()=>setSelected((prev)=>{
                                            return  SelectRow({table:prev,id:el.id,Id_row:info.id,Price:el.Place,Place:el.Place});
                                        })}>
                                            <Armchair key={ind*100} size={widthSet} color={selected.findIndex((e)=>e.id === el.id) === -1 ? '#e4e4e4ff' : '#00C2D0'}/>
                                        </TouchableOpacity>
                                    );
                                })
                            }
                        </View>
                    ) :
                    (
                        <View  style={{justifyContent:'center',flexDirection:'row',gap:rMS(40)}} key={index}>
                            <View style={{flexDirection:'row'}}>
                                {info.Seats.slice(0,Math.round(info.Seats.length / 2)).map((el,ind)=>{
                                    return el.Available === 0 ?
                                    (<Armchair key={ind} size={widthSet} color={reserved}/>) :
                                    (
                                        <TouchableOpacity key={ind} onPress={()=>setSelected((prev)=>{
                                            return  SelectRow({table:prev,id:el.id,Id_row:info.id,Price:el.Price,Place:el.Place});
                                        })}>
                                            <Armchair key={ind*100} size={widthSet} color={selected.findIndex((e)=>e.id === el.id) === -1 ? '#e4e4e4ff' : '#00C2D0'}/>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                            <View style={{flexDirection:'row'}}>
                                {info.Seats.slice(Math.round(info.Seats.length / 2)).map((el,ind)=>{
                                     return el.Available === 0 ?
                                    (<Armchair key={ind + Math.round(info.Seats.length / 2)} size={widthSet} color={reserved}/>) :
                                    (
                                        <TouchableOpacity key={ind + Math.round(info.Seats.length / 2)} onPress={()=>setSelected((prev)=>{
                                            return  SelectRow({table:prev,id:el.id,Id_row:info.id,Price:el.Price,Place:el.Place});
                                        })}>
                                            <Armchair key={ind*100} size={widthSet} color={selected.findIndex((e)=>e.id === el.id) === -1 ? '#e4e4e4ff' : '#00C2D0'}/>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>
                    );
                })}
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-evenly',paddingHorizontal:rMS(10)}}>
                <View style={{flexDirection:'row',alignItems:'center',gap:rMS(10)}}>
                    <View style={{width:rWid(0.03),aspectRatio:1,borderRadius:rWid(0.015),backgroundColor:'#e4e4e4ff'}}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{t('Available')}</Text>
                </View>
                <View style={{flexDirection:'row',alignItems:'center',gap:rMS(10)}}>
                    <View style={{width:rWid(0.03),aspectRatio:1,borderRadius:rWid(0.015),backgroundColor:reserved}}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{t('Reserved')}</Text>
                </View>
                <View style={{flexDirection:'row',alignItems:'center',gap:rMS(10)}}>
                    <View style={{width:rWid(0.03),aspectRatio:1,borderRadius:rWid(0.015),backgroundColor:'#00C2D0'}}/>
                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{t('Selected')}</Text>
                </View>
            </View>
        </ScrollView>)
        }
        <AnimatedLinear colors={linearColor} start={{x:0,y:0}} end={{x:1,y:0}} style={[{height:height * 0.3,width:width,backgroundColor:primarycolor,borderTopRightRadius:rMS(40),borderTopLeftRadius:rMS(40),padding:rMS(10),paddingHorizontal:rMS(40),justifyContent:'center',alignItems:'flex-start',gap:rMS(20),position:'absolute',top:'70%'},animatedStyle]}>
            <View style={{gap:rMS(10)}}>
                <View style={{flexDirection:'row',gap:rMS(20),alignItems:'center'}}>
                    <Clock7 size={20} />
                    <View style={{flexDirection:'row',gap:rMS(10),alignItems:'center'}}>
                        <Text style={{fontSize:RFValue(14),color:'rgba(256,256,256,0.8)',fontFamily:poppinregular}}>15 October 2025</Text>
                        <Text style={{fontSize:RFValue(14),color:'rgba(256,256,256,0.8)',fontFamily:poppinregular}}>6 Pm</Text>
                    </View>
                </View>
                <View style={{flexDirection:'row',gap:rMS(20),alignItems:'center'}}>
                    <Armchair size={20} />
                    <Text style={{flex:1,fontSize:RFValue(14),color:'rgba(256,256,256,0.8)',fontFamily:poppinregular}}>{t('Seats')} {selected.reduce((acc,curr)=>`${acc} ${curr.Place}`,'')}</Text>
                </View>
                <View style={{flexDirection:'row',gap:rMS(20),alignItems:'center'}}>
                    <Ticket size={20} />
                    <Text style={{fontSize:RFValue(14),color:'rgba(256,256,256,0.8)',fontFamily:poppinregular}}>Total {selected.reduce((acc,curr)=>acc + curr.Price,0)}</Text>
                </View>
            </View>
            <TouchableOpacity style={{borderRadius:rMS(20),backgroundColor:primarycolor,width:'100%',alignItems:'center',height:rMS(30)}}>
                <Text style={{fontFamily:poppinsmedium,fontSize:RFValue(14),color:'#fff'}}>{t('Buy')}</Text>
            </TouchableOpacity>
        </AnimatedLinear>
    </View>
  );
};
const styles = StyleSheet.create({
    Container:{
        width:width,
        height:height,
        backgroundColor:backgroundcolor,
    },
});
export default TicketDetails;
