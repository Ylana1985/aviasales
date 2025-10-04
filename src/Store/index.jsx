import { configureStore } from '@reduxjs/toolkit';
import ticketReducer from './ticketsSlise';

export default configureStore({
  reducer: {
    tickets: ticketReducer,
  },
});