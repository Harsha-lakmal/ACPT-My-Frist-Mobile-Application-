import { Text, View } from 'react-native';
import React, { Component } from 'react';
import { Avatar, Button, Card } from 'react-native-paper';

const LeftContent = props => <Avatar.Icon {...props} icon="folder" />;

export class StudentListScreen extends Component {
  render() {
    return (
      <View>
        <View>
          <Card>
            <Card.Content>
              <Button
                icon="magnify"
                mode="contained"
                style
                onPress={() => console.log('Pressed')}
              >
                SEARCH STUDENT
              </Button>
            </Card.Content>
          </Card>
        </View>

        <View>
          <Card>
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

export default StudentListScreen;
