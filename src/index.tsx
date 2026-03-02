import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from './serviceWorker';
import './index.css';
import 'lib-flexible';
import App from './App';
import { Provider } from 'react-redux';
import 'antd/dist/antd.css';
import 'assets/iconfont/iconfont.css'
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from './store'
ReactDOM.render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
        <App />
    </PersistGate>
  </Provider>,
  document.getElementById('root')
);

serviceWorker.unregister()
