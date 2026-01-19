import { api } from '@/src/api/api';
import { saveAuth } from '@/src/auth/authStorage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen(){
    const router = useRouter();
    const [username, setUsername] = useState('kminchelle');
    const [password, setPassword] = useState('0lelplR');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        try{
            setLoading(true);
            const res = await api.post('/auth/login',{
                username,
                password,
            });
            await saveAuth(res.data.token, res.data);
            router.replace('/(tabs)');
        }catch(e){
            Alert.alert('Login failed', 'Invalid credentials');
        }finally{
            setLoading(false);
        }
    };

    return (
  <View style={styles.container}>
    <Text style={styles.title}>Login</Text>

    <TextInput
      placeholder="Username"
      value={username}
      onChangeText={setUsername}
      style={styles.input}
    />
    <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>
            {loading? 'Logging in...':'Login'}
        </Text>
    </TouchableOpacity>
  </View>
);
}

const styles =StyleSheet.create({
    container: {
        flex:1,
        justifyContent: 'center',
        padding: 24,
    },
    title:{
        fontSize:26,
        fontWeight: '700',
        marginBottom: 24,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#007AFF',
        padding:14,
        borderRadius: 8,
        marginTop: 12,
    },
    buttonText: {
        color: '#fff',
        textAlign:'center',
        fontWeight:'600',
    }
})