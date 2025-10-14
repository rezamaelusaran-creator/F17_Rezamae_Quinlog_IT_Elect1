import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// FlatList to show messages
const MyFlatList = ({ messages }) => {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.messageBubble}>
          {item.image && (
            <Image source={{ uri: item.image }} style={styles.messageImage} />
          )}
          {item.text ? <Text style={styles.messageText}>{item.text}</Text> : null}
        </View>
      )}
      inverted
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
    />
  );
};

export default function MessengerApp() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const nextId = useRef(1);

  // Function to send a text message
  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: nextId.current++,
      text: inputText.trim(),
    };

    setMessages((prev) => [newMessage, ...prev]);
    setInputText('');
  };

  // Function to pick and send an image
  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert('Permission to access photos is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      const newMessage = {
        id: nextId.current++,
        image: result.assets[0].uri,
      };
      setMessages((prev) => [newMessage, ...prev]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Welcome to Messenger</Text>
      <KeyboardAvoidingView
        style={styles.innerContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <MyFlatList messages={messages} />

        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>📷</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.textInput}
            placeholder="Type a message"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />

          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  messageBubble: {
    backgroundColor: '#0078fe',
    padding: 10,
    marginVertical: 4,
    marginHorizontal: 12,
    borderRadius: 12,
    alignSelf: 'flex-end',
    maxWidth: '80%',
  },
  messageText: {
    color: '#fff',
    fontSize: 16,
  },
  messageImage: {
    width: 180,
    height: 180,
    borderRadius: 10,
    marginBottom: 6,
  },
  text: {
    fontSize: 16,
    padding: 20,
    borderTopWidth: 5,
    borderColor: '#ccc',
    backgroundColor: '#f9f9f9',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0078fe',
    borderRadius: 20,
    paddingHorizontal: 16,
    marginLeft: 8,
  },
  imageButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#555',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 6,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
