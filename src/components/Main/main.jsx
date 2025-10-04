import React from 'react';
import { useSelector } from 'react-redux';

import TicketList from '../TicketsList/tickets-list';
import SortingTab from '../SortingTab/sorting-tab';
import ErrorMsg from '../Error/error-msg';
import Spinner from '../Spinner/spinner';

import styles from './main.module.scss';

const Main = () => {
  const isLoading = useSelector((state) => state.tickets.isLoading);
  const error = useSelector((state) => state.tickets.error);
  return (
    <div className={styles.main}>
      <SortingTab />
      {isLoading && <Spinner />}
      {error && <ErrorMsg />}
      {!error && <TicketList />}
    </div>
  );
};

export default Main;