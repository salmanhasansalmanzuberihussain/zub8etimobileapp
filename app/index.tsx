import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import OnboardingScreen from '@/screens/onboardingscreen/onboarding.screen'

export default function Index() {
  return (
    <SafeAreaView>
     <OnboardingScreen/>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})