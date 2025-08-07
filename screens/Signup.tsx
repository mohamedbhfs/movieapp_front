import { View, Text,StyleSheet ,Dimensions, ScrollView} from 'react-native';
import React, { useRef } from 'react';
import { backgroundcolor, poppinregular, poppinsmedium, primarycolor } from '../Constants/Constant';
import { Check } from 'lucide-react-native';
import FirstScreenSignUp from '../components/FirstScreenSignUp';
import SecendScreeSignUp from '../components/SecendScreeSignUp';
import LastScreenSignUp from '../components/LastScreenSignUp';
import { useState } from 'react';
import  Animated from 'react-native-reanimated';
import { useAnimatedstyleColorLine1 } from '../Animations/Animation_Signup_Lines/Animation_line1/animatedstyle';
import { ColorLine } from '../Animations/Animation_Signup_Lines/Animation_line1/DrivedValue';
import { PaperProvider } from 'react-native-paper';
import DialogUpload from '../components/DialogUpload';
import { useTranslation } from 'react-i18next';
import { useNavigation ,useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { rMS } from '../functions/moderatescale';
import { RFValue } from 'react-native-responsive-fontsize';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DialogError from '../components/DialogError';
type props = NativeStackNavigationProp<ParametreScreen,'Signup'>;
type Routeprops =RouteProp<ParametreScreen,'Signup'>;
const {width} = Dimensions.get('screen');
const Signup = () => {
    const navigation = useNavigation<props>();
    const route = useRoute<Routeprops>();
    const Created = route.params?.Created;
    const scrollRef = useRef<ScrollView>(null);
    const [scrollX, setScrollX] = useState(Created ? width - 40 : 0);
    const colorLine1 = ColorLine(scrollX,1);
    const animatedStyleColorLine1 = useAnimatedstyleColorLine1(colorLine1);
    const colorLine2 = ColorLine(scrollX,2);
    const animatedStyleColorLine2 = useAnimatedstyleColorLine1(colorLine2);
    const [visibleDialogUpload,setVisibleDialogUpload] = useState(false);
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const [imageUri, setImageUri] = useState<string | null>(null);
    const { t } = useTranslation();
    const inset = useSafeAreaInsets();
  return (
    <PaperProvider>
    <View style={[styles.Container,{paddingTop:inset.top}]}>
        <Text style={{fontSize:rMS(24),fontFamily:poppinsmedium,color:'#fff',textAlign:'center',marginBottom:rMS(30)}}>{t('Sign up')}</Text>
        <View style={{marginBottom:rMS(20)}}>
            <View style={{paddingHorizontal:rMS(25),justifyContent:'center',alignItems:'center',marginBottom:rMS(10)}}>
                <View style={{position:'absolute',width:'100%',height:rMS(4),flexDirection:'row'}}>
                    <Animated.View style={[{flex:1},animatedStyleColorLine1]}/>
                    <Animated.View style={[{flex:1,backgroundColor:'#fff'},animatedStyleColorLine2]}/>
                </View>
                <View style={{flexDirection:'row',justifyContent:'space-between',width:'100%'}}>
                    {
                        new Array(3).fill(null).map((_,index)=>{
                            return(
                                <View key={index}>
                                    {Math.round(scrollX) > Math.round((index) * (width - (rMS(40)))) && <Check size={rMS(20)} color={'#fff'} style={{backgroundColor:primarycolor,borderRadius:10}}/>}
                                    {Math.round(scrollX) === Math.round((index) * (width - (rMS(40)))) && <View style={{width:rMS(20),height:rMS(20),borderRadius:rMS(10),backgroundColor:'#fff',borderWidth:rMS(5),borderColor:primarycolor}}/>}
                                    {Math.round(scrollX) < Math.round((index) * (width - (rMS(40)))) && <View style={{width:rMS(20),height:rMS(20),borderRadius:rMS(10),backgroundColor:'#ecececff',borderWidth:rMS(5),borderColor:'#a4a4a4ff'}}/>}
                                </View>
                            );
                        })
                    }
                </View>
            </View>
            <View style={{justifyContent:'center',alignItems:'center'}}>
                <View style={{flexDirection:'row',justifyContent:'space-between',width:'100%'}}>
                    <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'#fff',opacity: scrollX===Math.round((0) * (width - (rMS(40)))) ? 1 : 0.4}}>{t('Create Account')}</Text>
                    <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'#fff',opacity:scrollX===Math.round((1) * (width - (rMS(40)))) ? 1 : 0.4}}>{t('Personal Details')}</Text>
                    <Text style={{fontSize:RFValue(10),fontFamily:poppinregular,color:'#fff',opacity:scrollX===Math.round((2) * (width - (rMS(40)))) ? 1 : 0.4}}>{t('Confirmation')}</Text>
                </View>
            </View>
        </View>
        <View style={{flex:1}}>
            <ScrollView horizontal contentOffset={{x:Created ? width - rMS(40) : 0,y:0}} pagingEnabled showsHorizontalScrollIndicator={false} ref={scrollRef} scrollEnabled={false} onScroll={(e)=>{
                setScrollX(e.nativeEvent.contentOffset.x);}}>
                <FirstScreenSignUp scrollref={scrollRef} setShowErrorDialog={setShowErrorDialog}/>
                <SecendScreeSignUp scrollref={scrollRef} setVisibleDialogUpload={setVisibleDialogUpload} imageUri={imageUri}/>
                <LastScreenSignUp  scrollX={scrollX} navigation={navigation}/>
            </ScrollView>
        </View>
    </View>
    <DialogUpload setVisibleDialogUpload={setVisibleDialogUpload} visibleDialogUpload={visibleDialogUpload} setImageUri={setImageUri}/>
    <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
    </PaperProvider>

  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:rMS(20),
        flex:1,
        backgroundColor:backgroundcolor,
    },
});
export default Signup;
