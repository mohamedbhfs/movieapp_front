import { View, Text, Dimensions, Pressable } from 'react-native';
import React ,{useState,useRef,useEffect, RefObject} from 'react';
import type { VideoRef } from 'react-native-video';
import Video from 'react-native-video';
import NetInfo from '@react-native-community/netinfo';
import PauseComponent from './PauseComponent';
import Slider from '@react-native-community/slider';
import { rWid ,rMS} from '../functions/moderatescale';
import { SavePauseTimeToDB } from '../functions/SavePauseTimeToBdd';
import { DataTuple } from '../Types/DataType';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../Redux/Store';

const {width} = Dimensions.get('screen');
 const format = (seconds:number) => {
    let mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0');
    let secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    console.log('min:',mins);
    return `${mins}:${secs}`;
  };
const VideoComponent = ({lastKnownTime,LastTimeSavedBdd,info,paused,setPaused}:{lastKnownTime:RefObject<number>,LastTimeSavedBdd:RefObject<number>,info:DataTuple,paused:boolean,setPaused:React.Dispatch<React.SetStateAction<boolean>>}) => {
    const [reloadKey, setReloadKey] = useState(0);
    const [progress, setProgress] = useState<{currentTime: number; playableDuration: number; seekableDuration: number;}>({currentTime:0,playableDuration:0,seekableDuration:0});
    const [showControls, setShowControls] = useState(true);
    const hideControlsTimer = useRef<NodeJS.Timeout | null>(null);
    const videoRef = useRef<VideoRef>(null);
    const dispatch = useDispatch<AppDispatch>();
    const showControlsTemporarily = () => {
        setShowControls(true);

        // Efface l'ancien timer s’il existe
        if (hideControlsTimer.current) {
            clearTimeout(hideControlsTimer.current);
        }

        // Cache les contrôles après 3 secondes
        hideControlsTimer.current = setTimeout(() => {
            setShowControls(false);
        }, 3000);
        };
       useEffect(()=>{
        const unsubscribe = NetInfo.addEventListener((state) => {
            if (state.isConnected) {
            setReloadKey(prev => prev + 1);
            }
        });
        return () => unsubscribe();
    },[]);
    useEffect(()=>{
        if(paused) {
            SavePauseTimeToDB(lastKnownTime.current,LastTimeSavedBdd,info,dispatch);
        }
    },[paused,lastKnownTime,LastTimeSavedBdd,info,dispatch]);
  return (
    <View style={{ width: width, height: width * 9/16, position: 'relative',marginBottom:rMS(20)}}>
                <Pressable
                style={{width:'100%',height:'100%',position:'absolute',zIndex:10}}
                onPress={showControlsTemporarily}
                />
                <Video
                    key={reloadKey}
                    ref={videoRef}
                    paused={paused}
                    onLoad={() => {
                        const internalVideo = videoRef.current;
                        if (internalVideo && typeof internalVideo.seek === 'function') {
                        internalVideo.seek(lastKnownTime.current);
                        }
                    }}
                    onProgress={(x) => {
                        if (!paused) {
                        setProgress(x);
                        lastKnownTime.current = x.currentTime;
                        }
                    }}
                    source={require('../assets/video/Th_Fabelmans_Trim.mp4')}
                    controls={false}
                    resizeMode="cover"
                    style={{width: '100%', height: '100%'}}
                    />
                    {showControls && <View style={{position:'absolute',left:'50%',top:'50%',transform:[{translateX:'-50%'},{translateY:'-50%'}],zIndex:100}}>
                        <PauseComponent paused={paused} SetPaused={setPaused}/>
                    </View>}
                    {showControls && <View style={{position:'absolute',top:'80%',flexDirection:'row',justifyContent:'space-between',alignItems:'center',width:width,paddingHorizontal:rMS(10)}}>
                        <Text style={{color:'#fff'}}>{format(progress.currentTime)}</Text>
                        <Slider style={{width:rWid(0.75),height:40,zIndex:11}} minimumValue={0} maximumValue={progress.seekableDuration} minimumTrackTintColor="#ffffff" maximumTrackTintColor="#ffffff" thumbTintColor="#ffffff" onValueChange={(x)=>{ videoRef.current!.seek(x); showControlsTemporarily();}} value={progress.currentTime}/>
                        <Text style={{color:'#fff'}}>{format(progress.seekableDuration)}</Text>
                    </View>}
    </View>
  );
};
export default VideoComponent;
