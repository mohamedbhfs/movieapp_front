import { View, Text,TouchableOpacity, Dimensions,Modal} from 'react-native';
import React from 'react';
import { backgroundcolor,poppinsmedium,poppinregular, primarycolor } from '../Constants/Constant';
import { VerifyElements } from '../functions/VerifyElement';
import { SetBorderColor } from '../functions/SetBorderColor';
import { SetBackgroundColor } from '../functions/SetBackgroundColor';
import { moderateScale } from 'react-native-size-matters';
import { rHei, rMS, rWid } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { VerifyElementsNumber } from '../functions/VerifyElementsNumber';
import { DataType } from '../Types/DataType';
import { FindMovies } from '../functions/FindMovies';
const category = ['Action','Adventure','Animation','Comedy','Crime','Family'];
const Time = ['This Week','This Month','This Year','Last 5 years','Older'];
const Duration = ['Less than 1 hour','1-2 hours','Over 2 hours'];
const CustomFilter = ({visibleCustomFilter,setVisibleCustomFilter,setData,setShowErrorDialog}:{visibleCustomFilter:boolean,setVisibleCustomFilter:React.Dispatch<React.SetStateAction<boolean>>,setData:React.Dispatch<React.SetStateAction<DataType|null>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>}) => {
    const {width,height} = Dimensions.get('screen');
    const {t} = useTranslation();
    const [categories,setCategories] = useState<string[]>([]);
    const [times,setTimes] = useState<number[]>([]);
    const [durations,setDurations] = useState<number[]>([]);
  return (
      <>
        <Modal visible={visibleCustomFilter} transparent animationType="fade">
                    <View style={{flex:1,justifyContent:'flex-end'}}>
                        <View style={{height:height * 0.7,width:width,backgroundColor:backgroundcolor,borderTopRightRadius:moderateScale(40),borderTopLeftRadius:moderateScale(40),padding:moderateScale(10)}}>
                            <View style={{alignItems:'center'}}>
                                <View style={{height:rHei(0.004),width:rWid(0.35),backgroundColor:'#fff',borderRadius:rMS(10),marginBottom:rMS(10)}}/>
                                <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff'}}>{t('Custom Filters')}</Text>
                            </View>
                            <View style={{marginBottom:rMS(10)}}>
                                <Text style={{fontSize:RFValue(16),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>{t('Category')}</Text>
                                <View style={{flexDirection:'row',justifyContent:'space-between',flexWrap:'wrap',alignItems:'center',gap:rMS(10),paddingHorizontal:rMS(10)}}>
                                    {
                                        category.map((element,index)=>{
                                            return (
                                                <TouchableOpacity key={index} style={{backgroundColor:SetBackgroundColor({table:categories,element:element}),paddingHorizontal:rMS(10),paddingVertical:rMS(1),borderWidth:rMS(0.5),borderColor:SetBorderColor({table:categories,element:element}),borderRadius:rMS(15)}} onPress={()=>{
                                                    setCategories((prev)=>{
                                                        console.log(prev);
                                                        return VerifyElements({table:prev,element:element});
                                                    });}}>
                                                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{element}</Text>
                                                </TouchableOpacity>
                                            );
                                        })
                                    }
                                </View>
                            </View>
                                <View style={{marginBottom:rMS(10)}}>
                                    <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>{t('Time')}</Text>
                                    <View style={{flexDirection:'row',justifyContent:'space-evenly',flexWrap:'wrap',alignItems:'center',gap:rMS(10)}}>
                                        {
                                            Time.map((element,index)=>{
                                            return (
                                                <TouchableOpacity key={index} style={{backgroundColor:SetBackgroundColor({table:times,element:index + 1}),paddingHorizontal:rMS(10),paddingVertical:rMS(1),borderWidth:rMS(0.5),borderColor:SetBorderColor({table:times,element:index + 1}),borderRadius:rMS(15)}} onPress={()=>{
                                                     setTimes((prev)=>{
                                                        console.log(prev);
                                                        return VerifyElementsNumber({table:prev,element:index + 1});
                                                    });
                                                }}>
                                                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{t(element)}</Text>
                                                </TouchableOpacity>
                                            );
                                        })
                                        }
                                    </View>
                                </View>
                                <View style={{marginBottom:rMS(35)}} >
                                        <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff',marginBottom:rMS(5)}}>{t('Duration')}</Text>
                                        <View style={{flexDirection:'row',justifyContent:'space-evenly',flexWrap:'wrap',alignItems:'center',gap:rMS(10)}}>
                                        {
                                            Duration.map((element,index)=>{
                                            return (
                                                <TouchableOpacity key={index} style={{backgroundColor:SetBackgroundColor({table:durations,element:index + 1}),paddingHorizontal:rMS(10),paddingVertical:rMS(1),borderWidth:rMS(0.5),borderColor:SetBorderColor({table:durations,element:index + 1}),borderRadius:rMS(15)}} onPress={()=>setDurations((prev)=>{
                                                    return VerifyElementsNumber({table:prev,element:index + 1});
                                                })}>
                                                    <Text style={{fontSize:RFValue(14),fontFamily:poppinregular,color:'#fff'}}>{t(element)}</Text>
                                                </TouchableOpacity>
                                            );
                                        })
                                        }
                                        </View>
                                </View>
                                <TouchableOpacity style={{paddingVertical:rMS(1),paddingHorizontal:rMS(10),backgroundColor:primarycolor,alignItems:'center',borderRadius:rMS(20)}} 
                                onPress={()=>{
                                    setVisibleCustomFilter(false);
                                    FindMovies({Categories:categories,Times:times,Durations:durations,setData,setShowErrorDialog});
                                }}>
                                    <Text style={{fontSize:RFValue(16),fontFamily:poppinregular,color:'#fff'}}>{t('Save')}</Text>
                                </TouchableOpacity>
                            </View>
                    </View>
                </Modal>
    </>
  );
};

export default CustomFilter;



