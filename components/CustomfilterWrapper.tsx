import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { LayoutTemplate } from 'lucide-react-native';
import { rWid,rMS } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { filterColor,poppinregular } from '../Constants/Constant';
import CustomFilter from './CustomFilter';
import { useTranslation } from 'react-i18next';
import { DataType } from '../Types/DataType';
const CustomfilterWrapper = ({setData,setShowErrorDialog}:{setData:React.Dispatch<React.SetStateAction<DataType|null>>,setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>}) => {
    const [visibleCustomFilter,setVisibleCustomFilter] = useState(false);
    const {t} = useTranslation();
  return (
    <>
   <View style={{alignItems:'center',width:rWid(0.18)}}>
                        <TouchableOpacity style={{width:rWid(0.13),aspectRatio:1,borderRadius:rMS(10),backgroundColor:filterColor,justifyContent:'center',alignItems:'center',marginBottom:rMS(5)}} onPress={()=>{setVisibleCustomFilter(true);
                        }}>
                            <LayoutTemplate size={rMS(20)} color={'#fff'}/>
                        </TouchableOpacity>
                        <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'#fff',textAlign:'center'}}>{t('Custom Filters')}</Text>
    </View>
    <CustomFilter visibleCustomFilter={visibleCustomFilter} setVisibleCustomFilter={setVisibleCustomFilter} setData={setData} setShowErrorDialog={setShowErrorDialog}/>
    </>
  );
};

export default CustomfilterWrapper;
