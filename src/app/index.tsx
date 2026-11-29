
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { useColor } from '@/hooks/useColor';
import { useAuth, useSignIn } from '@clerk/expo';
import { Redirect, useRouter } from 'expo-router';
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable } from 'react-native';

const getMessage = (e: any) =>
  e?.longMessage ?? e?.message ?? 'Something went wrong. Please try again.';

export default function HomeScreen() {

  const { isSignedIn, isLoaded } = useAuth();
  const { signIn } = useSignIn();

  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('')
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');

  const router = useRouter();
  const muted = useColor('muted');

  if (!isLoaded) return null;
  if (isSignedIn) return <Redirect href="/(tab)/StockRequest" />;

  const handleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const { error: signInError } = await signIn.password({
        emailAddress: email.trim(),
        password,
      });
      if (signInError) {
        setError(getMessage(signInError));
        return;
      }
      if (signIn.status !== 'complete') {
        setError(`Sign-in needs another step (status: ${signIn.status}).`);
        return;
      }
      const { error: finalizeError } = await signIn.finalize();
      if (finalizeError) setError(getMessage(finalizeError));
      // On success isSignedIn turns true and the redirect above runs.
    } catch (e) {
      setError(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <View style={{
        height: 400,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Text style={{
          fontSize: 50,
          textAlign: 'center',
          lineHeight: 60
        }}>{"Welcome To\n"}
          <Text style={{
            fontSize: 50,
            color: 'orange',
            fontWeight: '700',
            lineHeight: 60
          }}>
            StockFlow
          </Text>
        </Text>
      </View>

      <View style={{
        gap: 20,
        paddingHorizontal: 20
      }}>
        <View style={{ gap: 10 }}>
          <Input label='Email'
            placeholder='Enter your email'
            icon={Mail}
            onChangeText={setEmail}
            value={email}
          />
          <Input
            label='Password'
            placeholder='Enter the password'
            secureTextEntry={!showPassword}
            icon={Lock}
            rightComponent={
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeOff size={22} color={muted} />
                ) : (
                  <Eye size={22} color={muted} />
                )}
              </Pressable>
            }
            onChangeText={setPassword}
            value={password}
          />
        </View>
        <Text style={
          {
            marginVertical: 10,
            color: 'red'
          }
        }>{error}</Text>
        <Button onPress={handleSignIn} loading={loading}
          icon={LogIn}>Sign In</Button>
      </View>

    </View>
  );
}
