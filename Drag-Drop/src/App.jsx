import React from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import List from './Componets/list';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      colors: ["red", "blue", "green", "yellow", "pink", "brown", "purple", "orange"]
    };
  }

  render() {
    return (
      <>
        <List colors={this.state.colors} />
      </>
    );
  }
}

export default App;

