import { AppRegistry } from 'react-native';
import appJson from './app.json';
const appName = appJson.name;
import App from './App';

AppRegistry.registerComponent(appName, () => App);
AppRegistry.runApplication(appName, {
  initialProps: {},
  rootTag: document.getElementById('root'),
});
