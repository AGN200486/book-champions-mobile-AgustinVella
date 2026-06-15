import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import BookList from './screens/bookList/BookList';
import MyBooks from './screens/myBooks/MyBooks';
import Profile from './screens/profile/Profile';

const BottomTabs = createBottomTabNavigator();

const BottomBarIcon = ({
  focused,
  name = 'help',
  size = 24,
  activeColor = '#177F10FF',
  inactiveColor = '#CCC',
}) => {
  return (
    <Ionicons
      name={name}
      size={size}
      color={focused ? activeColor : inactiveColor}
    />
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <BottomTabs.Navigator
        screenOptions={{
          sceneStyle: {
            paddingTop: 60,
            backgroundColor: '#FFF',
          },
          headerShown: false,
          tabBarActiveTintColor: '#177F10FF',
          tabBarInactiveTintColor: '#CCC',
          tabBarButton: (props) => (
            <Pressable {...props} android_ripple={{ color: 'transparent' }} />
          ),
        }}
      >
        <BottomTabs.Screen
          name='bookList'
          component={BookList}
          options={{
            tabBarLabel: 'Books',
            tabBarIcon: ({ focused }) => (
              <BottomBarIcon focused={focused} name='book' />
            ),
          }}
        />
        <BottomTabs.Screen
          name='myBooks'
          component={MyBooks}
          options={{
            tabBarLabel: 'My Books',
            tabBarIcon: ({ focused }) => (
              <BottomBarIcon focused={focused} name='library' />
            ),
          }}
        />
        <BottomTabs.Screen
          name='profile'
          component={Profile}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ focused }) => (
              <BottomBarIcon focused={focused} name='person' />
            ),
          }}
        />
      </BottomTabs.Navigator>
    </NavigationContainer>
  );
};

export default App;