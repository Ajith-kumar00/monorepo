import React from 'react';
import {
  Image,
  ImageBackground,
  StatusBar,
  Text,
  View,
} from 'react-native';
import ActionButton from '../ActionButton/ActionButton';
import styles from './WelcomeScreen.styles';

type WelcomeScreenProps = {
  onGetStarted: () => void;
};

export default function WelcomeScreen({
  onGetStarted,
}: WelcomeScreenProps) {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <Image
        source={require('../../../assets/restaurant-hero.png')}
        resizeMode="cover"
        style={styles.hero}
      />
      <ImageBackground
        source={require('../../../assets/restaurant-pattern.png')}
        resizeMode="cover"
        imageStyle={styles.pattern}
        style={styles.content}
      >
        <Text style={styles.title}>
          Any restaurant,{'\n'}any time
        </Text>
        <Text style={styles.description}>
          Book a table anywhere you with in a
          {'\n'}matter of seconds
        </Text>
        <ActionButton
          label="Get started"
          onPress={onGetStarted}
          buttonStyle={styles.button}
          labelStyle={styles.buttonText}
          activeOpacity={0.85}
        />
      </ImageBackground>
    </View>
  );
}
