// import './App.css';
import React, {useState} from 'react' ;
import { InputField } from './InputField';
import { TotalDisplay } from './TotalDisplay';
import {Item} from './Item';


function App() {
  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useState([]);

  const handleInputChange = (e) => {
    setInputValue (e.target.value);
  };

  const handleSubmit = () => {

    //creates a new item
    const newItem = {
      id : Date.now() ,
      name : inputValue , 
      quantity : 1 ,
    };

    // adding it to the list of items 
    setItems((prevItems) => [...prevItems, newItem]);
    // vider l'input 
    setInputValue('');

  };

  const handleIncrement = (itemId) => {
    setItems((prevItems) => 
      prevItems.map((it) => 
        it.id === itemId ? {...it, quantity : it.quantity + 1 } : it 
      )
    );
  };

  const handleDecrement = (itemId) => {
    setItems((prevItems) => 
      prevItems.map((it) => 
        it.id === itemId ? {...it, quantity : it.quantity - 1 } : it
      )
    );
  };


  return (
    <div>

      <InputField 
      value = {inputValue}
      onChange= {handleInputChange} 
      onSubmit = {handleSubmit}
      />

      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
      ))}

      <TotalDisplay item={items} /> 
    </div>  
  );
}


export default App;
