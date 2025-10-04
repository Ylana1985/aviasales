
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { showMoreTicket } from '../../Store/ticketsSlise';

import Ticket from '../Ticket/ticket';
import WarningMsg from '../WarningMsg/warning-msg';

import {filterTicketByTransfer} from '../../helpers/helpers';
import uniqueKey from '../../helpers/uniqueKey';

import styles from './ticket-list.module.scss';

const TicketList = () => {
  const tickets = useSelector((state) => state.tickets.tickets);
  const numShowTicket = useSelector((state) => state.tickets.numShowTicket);
  const showAllTickets = useSelector((state) => state.tickets.showAllTickets);
  const valueFilterTransfer = useSelector((state) => state.tickets.valueFilterTransfer);
  const error = useSelector((state) => state.tickets.error);
  const isLoading = useSelector((state) => state.tickets.isLoading);

  const dispatch = useDispatch();

  const ticketsFilter = tickets.filter((item) => filterTicketByTransfer(item, showAllTickets, valueFilterTransfer));

  return (
    <div className={styles.ticket_list}>
      {ticketsFilter.slice(0, numShowTicket).map((ticket) => (
        <Ticket key={uniqueKey()} {...ticket} />
      ))}
      {ticketsFilter.length === 0 && !error && !isLoading && <WarningMsg />}
      {ticketsFilter.length > numShowTicket && (
        <button type="button" className={styles.button} onClick={() => dispatch(showMoreTicket())}>
          ПОКАЗАТЬ ЕЩЕ 5 БИЛЕТОВ!
        </button>
      )}
    </div>
  );
};

export default TicketList;