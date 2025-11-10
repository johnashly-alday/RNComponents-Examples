import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {ActivityIndicator,View,StyleSheet,Text,Button,FlatList,SectionList,ImageBackground,Image,Alert,ScrollView,Pressable,TextInput,TouchableHighlight,
  TouchableOpacity,TouchableWithoutFeedback,VirtualizedList,} from 'react-native';

const DATA_FLATLIST = [
  { id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba', title: 'First Item' },
  { id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63', title: 'Second Item' },
  { id: '58694a0f-3da1-471f-bd96-145571e29d72', title: 'Third Item' },
];

const DATA_SECTIONLIST = [
  { title: 'Main dishes', data: ['Pizza', 'Burger', 'Risotto'] },
  { title: 'Sides', data: ['French Fries', 'Onion Rings', 'Fried Shrimps'] },
  { title: 'Drinks', data: ['Water', 'Coke', 'Beer'] },
  { title: 'Desserts', data: ['Cheese Cake', 'Ice Cream'] },
];

const imageBackground = { uri: 'https://legacy.reactjs.org/logo-og.png' };

const getItem = (_data, index) => ({
  id: Math.random().toString(12).substring(0),
  title: `Item ${index + 1}`,
});
const getItemCount = _data => 50;

const ListItem = ({ title }) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

export default function App() {
  const [timesPressed, setTimesPressed] = useState(0);
  const [text, setText] = useState('Useless Text');
  const [number, setNumber] = useState('');
  const [touchCount, setTouchCount] = useState(0);
  const [opacityCount, setOpacityCount] = useState(0);
  const [withoutFeedbackCount, setWithoutFeedbackCount] = useState(0);

  let textLog = '';
  if (timesPressed > 1) textLog = timesPressed + 'x onPress';
  else if (timesPressed > 0) textLog = 'onPress';

  return (
    <ImageBackground
      source={imageBackground}
      style={styles.imageBackground}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.largeText}>REACT NATIVE CORE COMPONENTS</Text>

        <Text style={styles.label}>Activity Indicator</Text>
        <ActivityIndicator size="large" color="#0000ff" />

        <Text style={styles.label}>Button</Text>
        <Button
          title="Press me"
          onPress={() => Alert.alert('Simple Button pressed')}
          color="#841584"
        />

        <Text style={styles.label}>FlatList</Text>
        <FlatList
          data={DATA_FLATLIST}
          renderItem={({ item }) => <ListItem title={item.title} />}
          keyExtractor={(item) => item.id}
          style={{ width: '100%' }}
        />

        <Text style={styles.label}>Images</Text>
        <View style={styles.imagesContainer}>
          <Image
            style={styles.tinyLogo}
            source={require('./assets/favicon.png')}
          />
          <Image
            style={styles.tinyLogo}
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          />
          <Image
            style={styles.logo}
            source={{
              uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
            }}
          />
        </View>

        <Text style={styles.label}>Pressable</Text>
        <Pressable
          onPress={() => setTimesPressed((current) => current + 1)}
          style={({ pressed }) => [
            pressed
              ? { backgroundColor: 'rgb(210, 230, 255)' }
              : { backgroundColor: 'white' },
            styles.wrapperCustom,
          ]}
        >
          {({ pressed }) => <Text style={styles.text}>{pressed ? 'Pressed!' : 'Press Me'}</Text>}
        </Pressable>
        <View style={styles.logBox}>
          <Text>{textLog}</Text>
        </View>

        <Text style={styles.label}>Scroll View</Text>
        <View style={styles.loremContainer}>
          <Text style={styles.loremText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua...
          </Text>
        </View>

        <Text style={styles.label}>SectionList</Text>
        <SectionList
          sections={DATA_SECTIONLIST}
          keyExtractor={(item, index) => item + index}
          renderItem={({ item }) => <ListItem title={item} />}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={styles.header}>{title}</Text>
          )}
          style={{ width: '100%' }}
        />

        <Text style={styles.label}>Text</Text>
        <View style={styles.boldContainer}>
          <Text style={styles.baseText}>
            I am bold
            <Text style={styles.innerText}> and red</Text>
          </Text>
        </View>

        <Text style={styles.label}>TextInput</Text>
        <View style={styles.textInputContainer}>
          <TextInput
            style={styles.input}
            onChangeText={(text) => setText(text)}
            value={text}
            placeholder="Type something"
          />
          <TextInput
            style={styles.input}
            onChangeText={(number) => setNumber(number)}
            value={number}
            placeholder="Enter a number"
            keyboardType="numeric"
          />
        </View>

        <Text style={styles.label}>TouchableHighlight</Text>
        <View style={styles.touchableContainer}>
          <TouchableHighlight onPress={() => setTouchCount(touchCount + 1)}>
            <View style={styles.touchButton}>
              <Text>Touch Here</Text>
            </View>
          </TouchableHighlight>
          <View style={styles.countContainer}>
            <Text style={styles.countText}>{touchCount || null}</Text>
          </View>
        </View>

        <Text style={styles.label}>TouchableOpacity</Text>
        <View style={styles.touchableContainer}>
          <View style={styles.countContainer}>
            <Text>Count: {opacityCount}</Text>
          </View>
          <TouchableOpacity
            style={styles.touchButton}
            onPress={() => setOpacityCount(opacityCount + 1)}
          >
            <Text>Press Here</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>TouchableWithoutFeedback</Text>
        <View style={styles.touchableContainer}>
          <View style={styles.countContainer}>
            <Text style={styles.countText}>Count: {withoutFeedbackCount}</Text>
          </View>
          <TouchableWithoutFeedback
            onPress={() => setWithoutFeedbackCount(withoutFeedbackCount + 1)}
          >
            <View style={styles.touchButton}>
              <Text>Touch Here</Text>
            </View>
          </TouchableWithoutFeedback>
        </View>

        <Text style={styles.label}>View</Text>
        <View style={styles.viewBoxesContainer}>
          <View style={{ height: 100, backgroundColor: 'blue', flex: 0.2 }} />
          <View style={{ height: 100, backgroundColor: 'red', flex: 0.4 }} />
          <Text style={styles.viewBoxesText}>Hello World!</Text>
        </View>

        <Text style={styles.label}>VirtualizedList</Text>
        <VirtualizedList
          data={[]}
          initialNumToRender={4}
          renderItem={({ item }) => <ListItem title={item.title} />}
          keyExtractor={(item) => item.id}
          getItemCount={getItemCount}
          getItem={getItem}
          style={{ width: '100%' }}
        />

        <StatusBar style="auto" />
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    alignItems: 'center',
  },
  largeText: {
    fontSize: 20,
    paddingBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
  },
  header: {
    fontSize: 28,
    backgroundColor: '#fff',
    paddingVertical: 5,
    paddingHorizontal: 10,
    fontWeight: 'bold',
  },
  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    marginVertical: 20,
  },
  tinyLogo: {
    width: 50,
    height: 50,
  },
  logo: {
    width: 66,
    height: 58,
  },
  wrapperCustom: {
    borderRadius: 8,
    padding: 10,
    marginVertical: 10,
  },
  text: {
    fontSize: 16,
  },
  logBox: {
    padding: 10,
    marginVertical: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#f0f0f0',
    backgroundColor: '#f9f9f9',
    width: '80%',
    alignItems: 'center',
  },
  loremContainer: {
    backgroundColor: 'pink',
    padding: 15,
    borderRadius: 8,
    marginVertical: 20,
    width: '100%',
  },
  loremText: {
    fontSize: 18,
  },
  boldContainer: {
    backgroundColor: '#ffe6e6',
    padding: 15,
    borderRadius: 8,
    marginVertical: 20,
    width: '100%',
    alignItems: 'center',
  },
  baseText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  innerText: {
    color: 'red',
    fontSize: 18,
  },
  textInputContainer: {
    width: '100%',
    padding: 10,
    backgroundColor: '#e6f7ff',
    borderRadius: 8,
    marginVertical: 20,
    alignItems: 'center',
  },
  input: {
    height: 40,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    width: '90%',
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  touchableContainer: {
    width: '100%',
    padding: 10,
    marginVertical: 20,
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
  },
  touchButton: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
    borderRadius: 5,
    width: '60%',
  },
  countContainer: {
    alignItems: 'center',
    padding: 10,
  },
  countText: {
    color: '#FF00FF',
    fontSize: 18,
  },
  viewBoxesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  viewBoxesText: {
    fontSize: 18,
    paddingHorizontal: 10,
  },
});
