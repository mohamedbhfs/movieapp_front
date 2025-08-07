import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Customtab from './components/Customtab';
import { Provider, useDispatch } from 'react-redux';
import store from './Redux/Store';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ParametreScreen } from './Types/ParametreScreen';
import Onboarding from './screens/Onboarding';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Home from './screens/Home';
import Watched from './screens/Watched';
import Ticket from './screens/Ticket';
import TicketDetails from './screens/TicketDetails';
import MovieDetails from './screens/MovieDetails';
import Setting from './screens/Setting';
import Langage from './screens/Langage';
import './config/i18n';
import ChangePassword from './screens/ChangePassword';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import { GOOGLE_WEB_CLIENT_ID } from '@env';
import { createBottomTabNavigator ,BottomTabBarProps} from '@react-navigation/bottom-tabs';
import { GetPersonalInfos } from './functions/GetPersonalInfos';
import { InterceptorReponse } from './src/api/InterceptorReponse';
const Tab = createBottomTabNavigator();
const CustomtabRender = (props:BottomTabBarProps)=><Customtab {...props}/>;
const MainTabs = ()=>{
    const dispatch = useDispatch();
  useEffect(()=>{
    const getinfos = async ()=>{
        await GetPersonalInfos({dispatch});
    };
    getinfos();
  },[dispatch]);
  return(
    <Tab.Navigator initialRouteName="Home" screenOptions={()=>({headerShown:false})} tabBar={CustomtabRender} >
      <Tab.Screen name="Home" component={Home}/>
      <Tab.Screen name="Watched" component={Watched}/>
      <Tab.Screen name="Ticket" component={Ticket}/>
      <Tab.Screen name="Setting" component={Setting}/>
    </Tab.Navigator>
  );
};
const App = () => {
    useEffect(() => {
      GoogleSignin.configure({
        webClientId:GOOGLE_WEB_CLIENT_ID,
      });
      InterceptorReponse();
    }, []);
  const Stack = createNativeStackNavigator<ParametreScreen>();
    return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Signup" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Onboarding" component={Onboarding} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Signup" component={Signup}/>
          <Stack.Screen name="TicketDetails" component={TicketDetails} />
          <Stack.Screen name="MovieDetails" component={MovieDetails}/>
          <Stack.Screen name="Langage" component={Langage}/>
          <Stack.Screen name="ChangePassword" component={ChangePassword}/>
          <Stack.Screen name="MainTabs" component={MainTabs}/>
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;
