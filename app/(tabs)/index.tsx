import { api } from '@/src/api/api';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

export default function FeedScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const LIMIT = 10;

  const fetchPosts = async (reset = false) => {
    if (loading && !reset) return;

    setLoading(true);
    const skip = reset ? 0 : page * LIMIT;

    try {
      const res = await api.get(`/posts?limit=${LIMIT}&skip=${skip}`);

      setPosts((prev) =>
        reset ? res.data.posts : [...prev, ...res.data.posts]
      );

      setPage((prev) => (reset ? 1 : prev + 1));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPosts(true);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts(true);
  };

  const renderItem = ({ item }: { item: Post }) => (
    <Pressable
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: '/post/[id]',
          params: { id: String(item.id) },
        })
      }
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text numberOfLines={2}>{item.body}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        onEndReached={() => {
          if (!loading) fetchPosts();
        }}
        onEndReachedThreshold={0.5}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListFooterComponent={loading ? <ActivityIndicator /> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  card: {
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 6,
  },
});
