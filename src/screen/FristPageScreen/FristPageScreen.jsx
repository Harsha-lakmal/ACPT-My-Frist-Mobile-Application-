import React, { Component } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Avatar, Button, Card, TextInput } from 'react-native-paper';

const LeftContent = props => <Avatar.Icon {...props} icon="school" />;

export class FristPageScreen extends Component {

  state = {
    text: ""
  };

  render() {
    return (
      <View style={styles.container}>

     
        <View style={styles.navbar}>
          <Text style={styles.navTitle}></Text>
        </View>

        
        <Card style={styles.card}>
          <Card.Content>

            <TextInput
              mode="outlined"
              label="Enter Student Name"
              style={styles.input}
              value={this.state.text}
              onChangeText={(text) => this.setState({ text })}
            />

            <Button
              icon="magnify"
              mode="contained"
              style={styles.button}
              onPress={() => console.log('Pressed')}
            >
              SEARCH STUDENT
            </Button>

          </Card.Content>
        </Card>

                {/* card-s */}

        <View>

             <Card style={styles.card}>
    <Card.Title title="_" subtitle="_" left={LeftContent} /> 
    <Card.Content>
      <Text variant="titleLarge">Student Name :</Text>
      <Text variant="bodyMedium">Student Contact No :</Text>
      <Text variant="bodyMedium">Student Mail :</Text>
    </Card.Content>
   
    <Card.Actions>
      <Button>DELETE</Button>
      <Button>UPDATE</Button>
    </Card.Actions>
  </Card>
            
            </View>

             <View>

             <Card style={styles.card}>
    <Card.Title title="_" subtitle="_" left={LeftContent} /> 
    <Card.Content>
      <Text variant="titleLarge">Student Name :</Text>
      <Text variant="bodyMedium">Student Contact No :</Text>
      <Text variant="bodyMedium">Student Mail :</Text>
    </Card.Content>
   
    <Card.Actions>
      <Button>DELETE</Button>
      <Button>UPDATE</Button>
    </Card.Actions>
  </Card>
            
            </View>
             <View>

             <Card style={styles.card}>
    <Card.Title title="_" subtitle="_" left={LeftContent} /> 
    <Card.Content>
      <Text variant="titleLarge">Student Name :</Text>
      <Text variant="bodyMedium">Student Contact No :</Text>
      <Text variant="bodyMedium">Student Mail :</Text>
    </Card.Content>
   
    <Card.Actions>
      <Button>DELETE</Button>
      <Button>UPDATE</Button>
    </Card.Actions>
  </Card>
            
            </View>

      </View>
      
    );
  }
}

export default FristPageScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2"
  },

  navbar: {
    height: 60,
    backgroundColor: "#837e8a",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4
  },

  navTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold"
  },

  card: {
    margin: 20,
    padding: 10,
    borderRadius: 10
  },

  input: {
    marginBottom: 20
  },

  button: {
    marginTop: 10
  }

});