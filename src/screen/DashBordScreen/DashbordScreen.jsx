import React, { Component } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Icon, Card } from 'react-native-paper';

export class DashbordScreen extends Component {
  render() {
    return (
      <SafeAreaView style={{ flex: 1 }}>

        
        <View
          style={{
            height: 70,
            backgroundColor: '#8777cf',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 15,
          }}
        >
          <Avatar.Image
            size={40}
            source={require('../../assets/asd.jpg')}
          />
          <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
            Dashboard
          </Text>
          <Icon source="bell" size={28} color="white" />
        </View>

       
        <View style={{ flex: 1, padding: 20 }}>

        
          <Card style={styles.card}>
            <Card.Content style={styles.row}>
              <Icon source="magnify" size={80} color="#8777cf" />
              <Text style={styles.text}>Search</Text>
            </Card.Content>
          </Card>

         
          <Card style={styles.card}>
            <Card.Content style={styles.row}>
              <Icon source="account-outline" size={80} color="#8777cf" />
              <Text style={styles.text}>Profile</Text>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content style={styles.row}>
              <Icon source="calendar-month" size={80} color="#8777cf" />
              <Text style={styles.text}>Calendar</Text>
            </Card.Content>
          </Card>

        </View>

      </SafeAreaView>
    );
  }
}

const styles = {
  card: {
    marginBottom: 15,
    borderRadius: 15,
    elevation: 4,
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    marginLeft: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
};

export default DashbordScreen;