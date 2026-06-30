import React, {Component, ErrorInfo, ReactNode} from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return {hasError: true, error};
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({hasError: false, error: null});
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <View style={styles.container}>
          <Icon name="alert-circle-outline" size={80} color="#FF007F" style={styles.icon} />
          <Text style={styles.title}>Oops! Something went wrong.</Text>
          <Text style={styles.message}>
            {this.state.error?.message || 'An unexpected error occurred in the application.'}
          </Text>
          <Pressable
            style={({focused, pressed}) => [
              styles.button,
              focused && styles.buttonFocused,
              pressed && styles.buttonPressed,
            ]}
            onPress={this.handleReset}
          >
            {({focused}) => (
              <Text style={[styles.buttonText, focused && styles.buttonTextFocused]}>
                Reload Application
              </Text>
            )}
          </Pressable>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0B0D17', // Dark immersive background
    padding: 40,
  },
  icon: {
    marginBottom: 20,
    textShadowColor: 'rgba(255, 0, 127, 0.4)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  message: {
    fontSize: 18,
    color: '#A0A5C0',
    textAlign: 'center',
    maxWidth: 600,
    marginBottom: 40,
    lineHeight: 28,
  },
  button: {
    backgroundColor: '#1E2235',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  buttonFocused: {
    borderColor: '#00F0FF',
    backgroundColor: '#2A2F45',
    shadowColor: '#00F0FF',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonPressed: {
    transform: [{scale: 0.95}],
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  buttonTextFocused: {
    color: '#00F0FF',
  },
});
