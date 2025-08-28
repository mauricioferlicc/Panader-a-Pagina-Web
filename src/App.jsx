import React, { useState } from 'react';
import './App.css';
import { FaFacebook, FaInstagram, FaBars, FaMicrophone, FaTimes, FaShoppingCart, FaTrash, FaChevronUp, FaLock} from 'react-icons/fa';
import { FaMapLocationDot } from 'react-icons/fa6';
import Footer from './componentes/footer';
import Carrusel1 from './componentes/Carrusel1';
import Login from './componentes/Login';

const PriProducts = [
  { id: 1, name: 'Pan', image: 'producto1.jpg', precio: '$201' },
  { id: 2, name: 'Medialunas', image: 'producto2.jpg', precio: '$202' },
  { id: 3, name: 'Sacramentos', image: 'producto3.jpg', precio: '$203' },
  { id: 4, name: 'Tortillas', image: 'producto4.jpeg', precio: '$204' },
  { id: 5, name: 'Tostado', image: 'producto5.jpg', precio: '$205' },
  { id: 6, name: 'Pan de Miga', image: 'producto6.jpg', precio: '$206' },
  { id: 7, name: 'Grisines', image: 'producto7.png', precio: '$13' },
  { id: 8, name: 'Galletas', image: 'producto8.jpg', precio: '$208' },
];

const SegProducts = [
  { id: 9, name: 'Lemon Pie', image: 'producto9.jpg', precio: '$209' },
  { id: 10, name: 'Coquitos', image: 'producto10.jpg', precio: '$210' },
  { id: 11, name: 'Tarta de Frutilla', image: 'producto11.png', precio: '$211' },
  { id: 12, name: 'Donas', image: 'producto12.jpg', precio: '$212' },
  { id: 13, name: 'Pasta Frola', image: 'producto13.jpg', precio: '$213' },
  { id: 14, name: 'Magdalenas', image: 'producto14.jpg', precio: '$214' },
  { id: 15, name: 'Rosquete', image: 'producto15.jpeg', precio: '$215' },
  { id: 16, name: 'Brownies', image: 'producto16.jpg', precio: '$216' },
  { id: 17, name: 'Alfajores de Maicena', image: 'producto17.jpg', precio: '$217' },
  { id: 18, name: 'Torta', image: 'producto18.jpeg', precio: '$218' },
  { id: 19, name: 'Masas Finas', image: 'producto19.png', precio: '$219' },
  { id: 20, name: 'Tocinitos', image: 'producto20.jpg', precio: '$220' },
];

const App = () => {
  const [user, setUser] = useState(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPriProducts, setFilteredPriProducts] = useState(PriProducts);
  const [filteredSegProducts, setFilteredSegProducts] = useState(SegProducts);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [confirmedOrders, setConfirmedOrders] = useState([]);
  const [orderAddress, setOrderAddress] = useState('');
  const [orderName, setOrderName] = useState('');

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const formatTranscript = (transcript) => {
    let words = transcript.split(' ');

    if (words.length >= 1) {
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1).toLowerCase();
    }

    if (words.length >= 2) {
      words[1] = words[1].charAt(0).toUpperCase() + words[1].slice(1).toLowerCase();
    }

    if (words.length === 3) {
      words[2] = words[2].charAt(0).toUpperCase() + words[2].slice(1).toLowerCase();
    }

    transcript = words.join(' ');

    if (transcript.endsWith('.')) {
      transcript = transcript.slice(0, -1);
    }

    return transcript;
  };

  const handleSearch = (query) => {
    const formattedQuery = query.trim().toLowerCase();
    setSearchQuery(formattedQuery);
  
    const filterProducts = (products, query) => {
      if (!query) return products;
      return products.filter(product => product.name.toLowerCase().startsWith(query));
    };
  
    setFilteredPriProducts(filterProducts(PriProducts, formattedQuery));
    setFilteredSegProducts(filterProducts(SegProducts, formattedQuery));
  };

  const startVoiceRecognition = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'es-AR';

    recognition.onresult = (event) => {
      let transcript = event.results[0][0].transcript.toLowerCase();
      transcript = formatTranscript(transcript);
      setSearchQuery(transcript);

      const filterProducts = (products, query) => {
        return products.filter(product => {
          const productName = product.name.toLowerCase();
          const queryWords = query.toLowerCase().split(' ');
          return queryWords.every(word => productName.includes(word));
        });
      };

      setFilteredPriProducts(filterProducts(PriProducts, transcript));
      setFilteredSegProducts(filterProducts(SegProducts, transcript));
    };

    const audio = document.getElementById('click-sound');
    audio.play();

    recognition.start();
  };

  const clearSearch = () => {
    setSearchQuery('');
    setFilteredPriProducts(PriProducts);
    setFilteredSegProducts(SegProducts);
  };

  const addToCart = (product) => {
    const productWithQuantity = {
      ...product,
      quantity: 1,
      totalPrice: parseFloat(product.precio.slice(1)),
      selectedOption: 'opcion1',
    };
    setCart([...cart, productWithQuantity]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const updateCartItemQuantity = (productId, newQuantity) => {
    const updatedCart = cart.map(item => {
      if (item.id === productId) {
        const updatedItem = {
          ...item,
          quantity: newQuantity,
          totalPrice: newQuantity * parseFloat(item.precio.slice(1)),
        };
        return updatedItem;
      }
      return item;
    });

    setCart(updatedCart);
  };

  const handleSelectChange = (event, productId) => {
    const { value } = event.target;
    setSelectedOptions({
      ...selectedOptions,
      [productId]: value,
    });
  };

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const confirmOrder = () => {
    if (!orderName || !orderAddress) {
      alert('Por favor, complete el nombre del pedido y la dirección.');
      return;
    }
  
    const newOrder = {
      id: Date.now(),
      name: orderName,
      address: orderAddress,
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        selectedOption: selectedOptions[item.id],
        totalPrice: item.totalPrice,
      })),
    };
  
    setConfirmedOrders([...confirmedOrders, newOrder]);
    setCart([]);
    setOrderAddress('');
    setOrderName('');
  
    alert('¡Su pedido ha sido confirmado!');
  };

  const handleDeleteOrder = (orderId) => {
    const updatedOrders = confirmedOrders.filter(order => order.id !== orderId);
    setConfirmedOrders(updatedOrders);
  };

  return (
    <div className='paginaweb' id='inicio'>
      <div className="redes-sociales">
        <a href="https://www.facebook.com/lasdeliciastucuman/"><FaFacebook /></a>
        <a href="https://maps.app.goo.gl/DvHoPQWS5cX2z5Vw7"><FaMapLocationDot /></a>
        <a href="https://www.instagram.com/lasdeliciasptucuman?igshid=MWx0ODFtdmZwaTB6ZA=="><FaInstagram /></a>
        <a href='#inicio'><FaChevronUp /></a>
      </div>

      <main className='inicio'>
        <h1 className='tituloinicio'>PANIFICACIÓN</h1>
        <div className='dropdown-container'>
          <div className='cart-icon' onClick={toggleCart}>
            <FaShoppingCart />
            {cart.length > 0 && <span className='cart-count'>{cart.length}</span>}
          </div>
          <button className='dropdown-button' onClick={toggleDropdown}>
            <FaBars />
          </button>
          {dropdownVisible && (
            <div className='dropdown-menu'>
              <a href='#productos'>Productos</a>
              <a href='#reposteria'>Repostería</a>
              <a href="#contactos">Contactos</a>
            </div>
          )}
        </div>
      </main>

      <Carrusel1 />

      <div className="search-container">
        <div className="input-container">
          <input
            type="text"
            id="searchInput"
            placeholder="¿Qué se te antoja hoy?"
            value={searchQuery}
            onChange={e => handleSearch(e.target.value)}
            aria-label="Ingrese el nombre del producto para buscar"
          />
          {searchQuery && (
            <FaTimes className="clear-icon" onClick={clearSearch} />
          )}
          <FaMicrophone className="voice-search-icon" onClick={startVoiceRecognition} />
        </div>

        <h2 className='productos' id='productos'>PRODUCTOS</h2>
        {filteredPriProducts.length > 0 ? (
          <ul>
            {filteredPriProducts.map(product => (
              <li key={product.id}>
                <div className="product-container">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="product-details">
                    <div className="product-name">{product.name}</div>
                    <div className="product-price">{product.precio}</div>
                  </div>
                  <button className='compraproducto' onClick={() => addToCart(product)}>Agregar al carrito</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className='nohayproduc'>No se encontraron productos con "{searchQuery}"</p>
        )}

        <h2 className='productos' id='reposteria'>REPOSTERÍA</h2>
        {filteredSegProducts.length > 0 ? (
          <ul>
            {filteredSegProducts.map(product => (
              <li key={product.id}>
                <div className="product-container">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="product-details">
                    <div className="product-name">{product.name}</div>
                    <div className="product-price">{product.precio}</div>
                  </div>
                  <button className='compraproducto' onClick={() => addToCart(product)}>Agregar al carrito</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className='nohayproduc'>No se encontraron productos con "{searchQuery}"</p>
        )}
      </div>

      {isCartOpen && (
        <div className="cart-dropdown">
          <h2 className='titulocarrito'>Carrito de Compras <FaShoppingCart /></h2>
          {cart.length > 0 ? (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${item.totalPrice.toFixed(2)}</div>
                    <div className="cart-item-controls">
                      <input
                        type='text'
                        placeholder='Nombre y apellido'
                        value={orderName}
                        onChange={(e) => setOrderName(e.target.value)}
                        className="cart-item-productot"
                      />
                      <input
                        type='text'
                        placeholder='¿A dónde se le envía?'
                        value={orderAddress}
                        onChange={(e) => setOrderAddress(e.target.value)}
                        className="cart-item-direcciont"
                      />
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateCartItemQuantity(item.id, parseInt(e.target.value))}
                        className="cart-item-quantityt"
                        placeholder="Cantidad"
                      />
                      <div className="cart-item-option">
                        <select
                          id={`options-${item.id}`}
                          value={selectedOptions[item.id]}
                          onChange={(e) => handleSelectChange(e, item.id)}
                          className="cart-item-selectt"
                        >
                          <option value="Elegir una opción">Elegir una opción</option>
                          <option value="Unidades">Unidades</option>
                          <option value="Porciones">Porciones</option>
                          <option value="Gramos">Gramos</option>
                          <option value="Kilos">Kilos</option>
                        </select>
                      </div>
                      <button className="basuracompra" onClick={() => removeFromCart(item.id)}><FaTrash /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No hay productos en el carrito</p>
          )}
          {cart.length > 0 && (
            <div className="button-container">
              <button onClick={clearCart} className="clear-cart-button">Vaciar Carrito</button>
              <button onClick={confirmOrder} className="confirm-order-button">Confirmar Pedido</button>
            </div>
          )}
        </div>
      )}

      <div className='pedidoconf'>
        <h1>SOLAMENTE PARA LOS TRABAJADORES DE LA PANADERÍA <FaLock/></h1>
        {user ? (
          <button onClick={handleLogout}>Cerrar Sesión</button>
        ) : (
          <Login onLogin={handleLogin} />
        )}
      </div>

      {user && (
        <div className="confirmed-orders">
          {confirmedOrders.length > 0 ? (
            <ul className="order-list">
              {confirmedOrders.map(order => (
                <li key={order.id} className="order-item">
                  <div className="order-header">
                    <p className="order-id">ID del Pedido: {order.id}</p>
                    <p className="order-name">Nombre del Pedido: {order.name}</p>
                    <p className="order-address">Dirección de Entrega: {order.address}</p>
                    <button className="delete-order-button" onClick={() => handleDeleteOrder(order.id)}>Eliminar Pedido</button>
                  </div>
                  <ul className="order-items-list">
                    {order.items.map(item => (
                      <li key={item.id} className="order-item-details">
                        <span className="item-name">{item.name}</span><br />
                        <span className="item-quantity">Cantidad: {item.quantity} {item.selectedOption}</span><br />
                        <span className="item-price">${item.totalPrice.toFixed(2)}</span><br />
                      </li>
                    ))}
                  </ul>
                  <div className="order-total">
                    <h4>Total del Pedido: ${order.items.reduce((total, item) => total + item.totalPrice, 0).toFixed(2)}</h4>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="no-orders">No hay pedidos confirmados.</p>
          )}
        </div>
      )}

      <Footer />
      <audio id="click-sound" src="mixkit-select-click-1109.wav" preload="auto"></audio>
      <p className='derechos' id="contactos">&copy; 2024 Mauricio Fer Licc</p>
    </div>
  );
}

export default App;