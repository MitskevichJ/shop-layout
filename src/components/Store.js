import React from 'react';
import IconSwitch from './IconSwitch';
import CardsView from './CardsView';
import ListView from './ListView';

class Store extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      viewMode: 'cards' 
    };
    this.products = [
      {
        name: "Nike Metcon 2",
        price: "130",
        color: "red",
        img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/1.jpg"
      }, {
        name: "Nike Metcon 2",
        price: "130",
        color: "green",
        img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/2.jpg"
      }, {
        name: "Nike Metcon 2",
        price: "130",
        color: "blue",
        img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/3.jpg"
      }, {
        name: "Nike Metcon 2",
        price: "130",
        color: "black",
        img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/4.jpg"
      }, {
        name: "Nike free run",
        price: "170",
        color: "black",
        img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/7.jpg"
      }, {
        name: "Nike Metcon 3",
        price: "150",
        color: "green",
        img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/5.jpg"
      }
    ];
  }

  handleSwitchView = () => {
    this.setState(prevState => ({
      viewMode: prevState.viewMode === 'cards' ? 'list' : 'cards'
    }));
  };

  render() {
    const { viewMode } = this.state;
    const iconName = viewMode === 'cards' ? 'view_list' : 'view_module';

    return (
      <div className="store">
        <IconSwitch 
          icon={iconName} 
          onSwitch={this.handleSwitchView} 
        />
        {viewMode === 'cards' ? 
          <CardsView cards={this.products} /> : 
          <ListView items={this.products} />
        }
      </div>
    );
  }
}

export default Store;