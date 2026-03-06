import * as React from 'react';
import { Avatar, Button, Card, Text, TextInput } from 'react-native-paper';
import { StyleSheet, Alert, View, SafeAreaView } from 'react-native';
import { useState } from 'react';
import axios from "axios";

const LeftContent = props => <Avatar.Icon {...props} icon="apple" />;

const MyComponent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://student-api.acpt.lk/api/login",
        {
          email: email,
          password: password
        }
      );

      console.log(response.data);
      Alert.alert("Success", "Login Successful!");

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong!");
    }
  };

  return (
    
    <View style={styles.mainContainer}>
      <Card style={styles.card}>
        <Card.Title
          title="Login"
          subtitle="Welcome Back"
          left={LeftContent}
        />
        <Card.Content>
          <TextInput
            mode="outlined"  
            style={styles.input}
            label="Enter Your Email"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            mode="outlined"
            style={styles.input}
            label="Enter Your Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button 
            mode="contained" 
            onPress={handleSubmit} 
            style={styles.button}
          >
            LOGIN
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1, 
    justifyContent: 'center',  
    backgroundColor: '#f0f2f5',  
    padding: 20,
  },
  card: {
    elevation: 5,  
    borderRadius: 15,
  },
  input: {
    marginBottom: 10,
    backgroundColor: '#fff',  
  },
  actions: {
    justifyContent: 'center',  
    paddingBottom: 15,
  },
  button: {
    width: '50%',  
  }
});

export default MyComponent;