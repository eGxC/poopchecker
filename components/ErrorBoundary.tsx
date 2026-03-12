import React, { Component, ReactNode } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: string | null;
}

/**
 * Error Boundary Component
 * Catches JavaScript errors anywhere in the child component tree
 * and displays a fallback UI instead of crashing the app
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error details
    console.error('[ErrorBoundary] Caught error:', error);
    console.error('[ErrorBoundary] Error info:', errorInfo);

    this.setState({
      error,
      errorInfo: errorInfo.componentStack || null,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, backgroundColor: '#FFF5F5', paddingHorizontal: 24, paddingVertical: 48 }}>
          <ScrollView style={{ flex: 1 }}>
            {/* Error Icon */}
            <View style={{ alignItems: 'center', marginBottom: 24 }}>
              <View style={{
                width: 80,
                height: 80,
                backgroundColor: '#FEE2E2',
                borderRadius: 40,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <Text style={{ fontSize: 40 }}>⚠️</Text>
              </View>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 }}>
                Oops! Something went wrong
              </Text>
              <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center' }}>
                The app encountered an unexpected error. Please try restarting.
              </Text>
            </View>

            {/* Error Details (Development Only) */}
            {__DEV__ && this.state.error && (
              <View style={{ backgroundColor: '#FEF2F2', padding: 16, borderRadius: 8, marginBottom: 16 }}>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#7F1D1D', marginBottom: 8 }}>
                  Error Details:
                </Text>
                <Text style={{ fontSize: 12, color: '#991B1B', fontFamily: 'monospace' }}>
                  {this.state.error.toString()}
                </Text>
                {this.state.errorInfo && (
                  <>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#7F1D1D', marginTop: 16, marginBottom: 8 }}>
                      Component Stack:
                    </Text>
                    <Text style={{ fontSize: 12, color: '#991B1B', fontFamily: 'monospace' }}>
                      {this.state.errorInfo}
                    </Text>
                  </>
                )}
              </View>
            )}

            {/* Reset Button */}
            <TouchableOpacity
              onPress={this.handleReset}
              style={{
                backgroundColor: '#F43F5E',
                paddingVertical: 16,
                paddingHorizontal: 24,
                borderRadius: 999,
                alignItems: 'center',
                marginTop: 16
              }}
              activeOpacity={0.8}
            >
              <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>
                Try Again
              </Text>
            </TouchableOpacity>

            {/* Help Text */}
            <View style={{ marginTop: 32, backgroundColor: '#EFF6FF', padding: 16, borderRadius: 8 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#1E3A8A', marginBottom: 8 }}>
                💡 If the problem persists:
              </Text>
              <Text style={{ fontSize: 12, color: '#1E40AF', marginBottom: 4 }}>
                • Restart the app completely
              </Text>
              <Text style={{ fontSize: 12, color: '#1E40AF', marginBottom: 4 }}>
                • Clear app data from settings
              </Text>
              <Text style={{ fontSize: 12, color: '#1E40AF' }}>
                • Contact support if issue continues
              </Text>
            </View>
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }
}
