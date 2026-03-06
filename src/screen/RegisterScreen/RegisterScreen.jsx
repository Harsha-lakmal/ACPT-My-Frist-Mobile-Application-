import * as React from 'react';
import { Avatar, Card, Text, TextInput, Button } from 'react-native-paper';
import { useState } from 'react';
import { Alert, View, StyleSheet, ScrollView } from 'react-native';  
import axios from 'axios';

const LeftContent = props => <Avatar.Icon {...props} icon="apple" />;

const RegisterScreen = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://student-api.acpt.lk/api/register",
        {
          name: name,
          email: email,
          password: password
        }
      );
      console.log(response.data);
      Alert.alert("Success", "Register Successful!");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong!");
    }
  };

  return (
     
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Card.Title
          title="Register"
          subtitle="Create Account"
          left={LeftContent}
        />

        <Card.Content>
          <Text variant="titleLarge">WELCOME TO REGISTER PAGE</Text>
          <Text variant="bodyMedium">PROUDLY MADE IN SRI LANKA</Text>
        </Card.Content>

        <TextInput
          label="Enter Your Name"
          value={name}
          onChangeText={text => setName(text)}
          style={styles.input}
        />

        <TextInput
          label="Enter Your Email"
          value={email}
          onChangeText={text => setEmail(text)}
          style={styles.input}
        />

        <TextInput
          label="Enter Your Password"
          value={password}
          secureTextEntry
          onChangeText={text => setPassword(text)}
          style={styles.input}
        />

        <Card.Actions>
          <Button
            icon="apple"
            mode="contained"
            onPress={handleSubmit}
            style={styles.button}
          >
            Register
          </Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
};

 
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,  
    justifyContent: 'center',  
    backgroundColor: '#f5f5f5',  
  },
  card: {
    margin: 20,
    elevation: 4,  
  },
  input: {
    margin: 10,
  },
  button: {
    width: '100%',  
    padding: 5 ,
    color: "#E01519"
  }
});

export default RegisterScreen;