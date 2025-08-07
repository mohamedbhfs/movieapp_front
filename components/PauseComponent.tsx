import { Pressable, View } from 'react-native';
import React from 'react';
import { rMS } from '../functions/moderatescale';
import { Pause, Play } from 'lucide-react-native';

const PauseComponent = ({paused,SetPaused}:{paused:boolean,SetPaused:React.Dispatch<React.SetStateAction<boolean>>}) => {
  return (
    <View style={{width:rMS(40),aspectRatio:1,borderRadius:rMS(20),backgroundColor:'rgba(255,255,255,0.8)',justifyContent:'center',alignItems:'center',zIndex:100}}>
        {paused ?
        <Pressable onPress={()=>SetPaused(!paused)} style={{zIndex:100}}>
            <Play size={rMS(25)} color={'rgba(0,0,0,0.8)'}/>
        </Pressable>
         :
        <Pressable onPress={()=>SetPaused(!paused)} style={{zIndex:100}}>
           <Pause size={rMS(25)} color={'rgba(0,0,0,0.8)'}/>
        </Pressable>
        }
    </View>
  );
};

export default PauseComponent;
