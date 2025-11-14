function AddToCard(name,price)
{
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  let item = cart.find(fruit => fruit.name === name);


  if (item) 
    {
        item.quantity += 1;
    } 
    else 
    {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
      alert(`${name} added to cart!`);
}


//=====================================================================

