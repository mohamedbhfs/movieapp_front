import { View } from 'react-native';
import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity } from 'react-native';
import { CirclePlay, CircleUser, House, Ticket } from 'lucide-react-native';
import { rMS } from '../functions/moderatescale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundcolor } from '../Constants/Constant';

const Customtab = ({state,navigation}:BottomTabBarProps) => {
    const insets = useSafeAreaInsets();
  return (
    <View style={{width:'100%',flexDirection:'row',justifyContent:'space-between',paddingHorizontal:rMS(20),alignItems:'center',backgroundColor:backgroundcolor, height:rMS(60),paddingBottom:insets.bottom}}>
      {state.routes.map((route,index)=>{
        const iconColor = state.index === index ? '#fff' : 'rgba(255,255,255,0.4)';
        return(
            <TouchableOpacity key={index} onPress={()=>navigation.navigate(route.name)} style={{}}>
                {route.name === 'Home' && (
                   <House size={rMS(25)} color={iconColor} strokeWidth={rMS(2)} />
                )}
                {route.name === 'Watched' && (
                   <CirclePlay size={rMS(25)} color={iconColor} strokeWidth={rMS(2)} />
                )}
                {
                  route.name === 'Setting' && (
                    <CircleUser size={rMS(25)} color={iconColor} strokeWidth={rMS(2)}  />
                  )
                }
                {
                  route.name === 'Ticket' && (
                    <Ticket size={rMS(25)} color={iconColor} strokeWidth={rMS(2)}  />
                  )
                }
            </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Customtab;
