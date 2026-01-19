import { api } from '@/src/api/api';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Button,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';

export default function CreatePostScreen() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  const submitPost = async () => {
    if (!title || !body) {
      Alert.alert('Validation', 'Title and body are required');
      return;
    }

    setLoading(true);

    try {
      await api.post('/posts/add', {
        title,
        body,
        userId: 1,
      });

      Alert.alert('Success', 'Post created');
      router.back(); // go back to Feed
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Post title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Post body"
        value={body}
        onChangeText={setBody}
        style={[styles.input, styles.textArea]}
        multiline
      />

      {loading ? (
        <ActivityIndicator />
      ) : (
        <Button title="Create Post" onPress={submitPost} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
});
