import React from "react";
import {Image,Text, View, StyleSheet, Dimensions} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient';



export default function OnboardingScreen(){
    return (
        <View style={styles.container}>
          <Image source ={require("@/assets/onboarding/onboarding.jpg")}
          style={styles.backgroundImage}
          />
          <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.overlay}/>
        </View>
    )
}

const { height, width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container:{
        flex:1,
        width: "100%",
        height: "100%",
    },
    backgroundImage:{
        width,
        height,
        position: "absolute",
        top:0, 
        left:0, 
        resizeMode: "cover"
    }, 
    overlay:{
        position:"absolute",
        left:0,
        right:0,
        bottom:0,
        height: height * 0.6
    },
});