import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './components/LoginScreen.jsx';
import HomeScreen from './components/HomeScreen.jsx';
import DetailsScreen from './components/DetailsScreen.jsx';
import AdminScreen from './components/AdminScreen.jsx';

const Stack = createStackNavigator();

export default function App() {

  // 1. 'vehicles' is the variable holding the list of cars.
  // 2. 'setVehicles' is the ONLY function allowed to change that list.
  // We put it here ("Lift State Up") so both Home (read) and Admin (write) can access it.
  const [vehicles, setVehicles] = useState([
    { id: '1', name: 'Toyota Corolla', price: 60 },
    { id: '2', name: 'BMW X5', price: 150 },
  ]);

  // Function to add a new vehicle to the list
  //t5ali le9dom meloul ou tzid car jdida lel array a5er wahda
  const addVehicle = (car) => {
    setVehicles([...vehicles, car]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* We define the Login Screen. headerShown: false hides the top bar. */}
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        
        <Stack.Screen name="Home">
          {/* CUSTOM PROP PASSING
            Instead of just component={HomeScreen}, we use a function (props) => ...
            This allows us to pass the 'vehicles' data directly to the screen. 
        */}
          {props => <HomeScreen {...props} vehicles={vehicles} />}
        </Stack.Screen>

        <Stack.Screen name="Details" component={DetailsScreen} />
        
        {/* We pass the 'addVehicle' function to Admin so it can save data back here. */}
        <Stack.Screen name="Admin">
          {props => <AdminScreen {...props} addNewCar={addVehicle} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}