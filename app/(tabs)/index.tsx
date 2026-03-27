import { LocationAccuracy, LocationObject, getCurrentPositionAsync, requestForegroundPermissionsAsync, watchPositionAsync } from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import MapView, { LatLng, Marker } from 'react-native-maps';
import { styles } from "../../src/styles";

export default function App() {
  const [location, setLocation] = useState<LocationObject | null>(null);
  
  const [markers, setMarkers] = useState<LatLng[]>([]);
  const mapRef = useRef<MapView>(null);
  async function requestLocationsPermissions(){
  
    const { granted } = await requestForegroundPermissionsAsync();
  if(granted){
   
    const currentPosition = await getCurrentPositionAsync(); 
   
    setLocation(currentPosition);
    
    console.log("Localização atual = >", currentPosition);
}  
}
  useEffect(() => {
    requestLocationsPermissions();
}, []);
useEffect(() => {
 watchPositionAsync({
  accuracy: LocationAccuracy.Highest,
  timeInterval: 1000,
  distanceInterval: 1
 }, ( response ) => {
  console.log("nova localização! => ", response);
  setLocation(response);
  mapRef.current?.animateCamera({
    pitch: 70,
    center: response.coords
  })
});
},[]);
    return(
      <view style={styles.container}>
        {
        location && 
        <MapView 
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005
        }}
      >
        <Marker
        coordinate={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        }}
        />
        </MapView>
      }

      </view>
    );
}

  
    