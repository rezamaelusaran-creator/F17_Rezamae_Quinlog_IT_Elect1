 import React, { useState } from 'react';
import {
  View,
  TextInput,
  Image,
  Button,
  FlatList,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';

export default function CommentApp() {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState('');
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const handleAddComment = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setComments(prev => [...prev, trimmed]);
    setInput('');
  };

  const handleLike = () => {
    setLikes(prev => (isLiked ? prev - 1 : prev + 1));
    setIsLiked(!isLiked);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={80}
    >
      <View style={styles.postCard}>
        <Text style={styles.title}>My Post</Text>

        <Image
          source={require('./picture/me.jpg')}
          style={styles.picture}
          resizeMode="cover"
        />

        <View style={styles.actions}>
          <TouchableOpacity onPress={handleLike} style={styles.actionButton}>
            <Text style={[styles.actionText, isLiked && { color: '#1877f2' }]}>
              👍 {isLiked ? 'Liked' : 'Like'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowComments(!showComments)}
            style={styles.actionButton}
          >
            <Text style={styles.actionText}>💬 Comment</Text>
          </TouchableOpacity>
        </View>

        {/* ✅ Fixed string interpolation */}
        {likes > 0 && (
          <Text style={styles.likeCount}>
            {likes} {likes === 1 ? 'Like' : 'Likes'}
          </Text>
        )}

        {showComments && (
          <>
            <TextInput
              style={styles.input}
              placeholder="Write a comment..."
              value={input}
              onChangeText={setInput}
              multiline
            />
            <Button
              title="Post Comment"
              onPress={handleAddComment}
              disabled={input.trim() === ''}
            />
          </>
        )}

        <FlatList
          style={styles.list}
          data={comments}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={
            <Text style={styles.noComments}>
              {showComments ? 'No comments yet.' : ''}
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.commentBox}>
              <Text style={styles.commentUser}>You</Text>
              <Text style={styles.commentText}>{item}</Text>
            </View>
          )}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f0f2f5',
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  picture: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 8,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionText: {
    fontSize: 16,
    color: '#444',
  },
  likeCount: {
    fontSize: 14,
    color: '#555',
    marginLeft: 10,
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 20,
    padding: 10,
    fontSize: 15,
    marginTop: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    textAlignVertical: 'top',
  },
  list: {
    marginTop: 10,
  },
  noComments: {
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  commentBox: {
    backgroundColor: '#f0f2f5',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  commentUser: {
    fontWeight: 'bold',
    marginBottom: 3,
  },
  commentText: {
    fontSize: 15,
  },
});
