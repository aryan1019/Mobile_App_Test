import React, { useState } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Header } from './src/Components/Header';
import { SideNav } from './src/Components/SideNav';
import { Dashboard } from './src/Components/Dashboard';
import { Colors } from './src/constants/Colors';

function App() {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);


  const toggleSideNav = () => {
    setIsSideNavOpen(!isSideNavOpen);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={Colors.card} />
      <View style={styles.container}>
        {/* Header - Always on top */}
        <Header onMenuPress={toggleSideNav} />
        
        <View style={styles.mainLayout}>
          {/* SideNav - Sidebar on Tablet/Web, Drawer on Mobile */}
          <SideNav 
            isOpen={isSideNavOpen} 
            onClose={() => setIsSideNavOpen(false)} 
          />
          
          {/* Main Content Area */}
          <View style={styles.contentArea}>
            <Dashboard />
          </View>
        </View>


      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mainLayout: {
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  contentArea: {
    flex: 1,
    overflow: 'hidden',
  },

});

export default App;
