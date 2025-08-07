import { View, Dimensions ,TouchableOpacity,Text} from 'react-native';
import React from 'react';
import LottieView from 'lottie-react-native';
import { backgroundcolor,poppinsmedium,primarycolor } from '../Constants/Constant';
import { rMS } from '../functions/moderatescale';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { RFValue } from 'react-native-responsive-fontsize';
const {width} = Dimensions.get('screen');
const LastScreenSignUp = ({scrollX,navigation}:{scrollX:number,navigation:NativeStackNavigationProp<ParametreScreen>}) => {
  return (
    <View style={{width:width - rMS(40),alignItems:'center',backgroundColor:backgroundcolor}}>
      <LottieView
      source={require('../assets/lottie/Account_Created.json')}
      style={{width:width * 0.8,height:width *  0.8}}
      autoPlay={Math.round(scrollX) === Math.round(2 * width - rMS(80)) ? true : false}
      loop={false}
      />
      <TouchableOpacity style={{width:width * 0.8,paddingVertical:rMS(2),backgroundColor:primarycolor,alignItems:'center',justifyContent:'center',borderRadius:rMS(20)}} onPress={()=>navigation.reset({
        index:0,
        routes:[{name:'MainTabs'}],
      })}>
              <Text style={{fontSize:RFValue(14),fontFamily:poppinsmedium,color:'#fff'}}>Go to dashbord</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LastScreenSignUp;
