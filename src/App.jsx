import './App.css';
import { GenButton, GenIcon, ButtonFlavor, Icon } from '@genetec/gelato-react';

function App() {
  return (
    <GenButton flavor={ButtonFlavor.Solid}>
      <GenIcon icon={Icon.Camera}></GenIcon>
      <GenIcon icon={Icon.Camera}></GenIcon>
    </GenButton>
    
  );
}

export default App;
