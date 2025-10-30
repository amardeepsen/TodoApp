import React, { useEffect, useState, FC } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  ListRenderItem,
} from 'react-native';
import axios from 'axios';

// ✅ Type for API data
interface PostType {
  id: number;
  title: string;
  body: string;
}

const PostsScreen: FC = () => {
  const [data, setData] = useState<PostType[]>([]);  // ✅ array type
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);

  // ✅ Fetch API function
  const fetchData = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axios.get<PostType[]>(
        `https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`
      );

      // ✅ Add new fetched data into previous data
      setData(prevData => [...prevData, ...response.data]);

      // ✅ Increment page
      setPage(prev => prev + 1);
    } catch (err) {
      console.warn("Error fetching posts:", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Render list item (strong typing)
  const renderItem: ListRenderItem<PostType> = ({ item }) => (
    <View style={[styles.card,{flexDirection:'row',gap:15}]}>
        <Text style={styles.title}>{item.id}</Text>
      <Text style={styles.title}>{item.title}</Text>
    </View>
  );

  // ✅ Loader footer
  const renderFooter = () => {
    return loading ? <ActivityIndicator size="large" style={{ margin: 20 }} /> : null;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        onEndReached={fetchData}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
};

export default PostsScreen;

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  card: { backgroundColor: "#eee", marginBottom: 17, padding: 18, borderRadius: 8 },
  title: { fontSize: 16, color: "#333" },
});
