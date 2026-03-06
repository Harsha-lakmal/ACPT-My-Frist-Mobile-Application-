import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';
import { Avatar, Card, TextInput, Button, List } from 'react-native-paper';

const LeftContent = props => <Avatar.Icon {...props} icon="arrow-left" />;
const st_icon = props => <Avatar.Icon {...props} icon="account" />;

export class AddStudentScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      phone: '',
      email: '',
      address: '',
      accordionExpanded: true, 
    };
  }

  handleAccordionPress = () => {
    this.setState({ accordionExpanded: !this.state.accordionExpanded });
  };

  render() {
    return (
      <View style={{ flex: 1, padding: 10 }}>

       
        <Card style={styles.card}>
          <Card.Title title="ADD STUDENT" left={LeftContent} />
        </Card>

     
        <Card style={styles.card}>
          <Card.Title title="Student Info" left={st_icon} />
          <Card.Content>
            <TextInput
              label="Name"
              value={this.state.name}
              mode="outlined"
              onChangeText={text => this.setState({ name: text })}
              style={{ marginBottom: 10 }}
            />
            <TextInput
              label="Phone No"
              value={this.state.phone}
              mode="outlined"
              onChangeText={text => this.setState({ phone: text })}
              style={{ marginBottom: 10 }}
            />
            <TextInput
              label="Email"
              value={this.state.email}
              mode="outlined"
              onChangeText={text => this.setState({ email: text })}
            />
          </Card.Content>
        </Card>

       
        <Card style={styles.card}>
          <Card.Title title="Student Address" />
          <Card.Content>
            <TextInput
              label="Address"
              value={this.state.address}
              mode="outlined"
              onChangeText={text => this.setState({ address: text })}
            />
          </Card.Content>
        </Card>

        
        <Card style={styles.card}>
          <Card.Title title="Course" />
          <Card.Content>
            <List.Section title="">
              
              <List.Accordion
                title="Computer Scince"
                left={props => <List.Icon {...props} icon="folder" />}
              >
                <List.Item title="WEb-Development" />
                <List.Item title="Structural Engineering (SE)" />
                <List.Item title="Software Engineering (SE)  " />
              </List.Accordion>

              
              
            </List.Section>
          </Card.Content>
        </Card>

       
        <Button
          icon="delete"
          mode="contained"
          style={{ marginTop: 10 }}
          onPress={() => console.log('Delete Student pressed')}
        >
          DELETE STUDENT
        </Button>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    borderRadius: 12,
    elevation: 3,
    padding: 5,
  },
});

export default AddStudentScreen;