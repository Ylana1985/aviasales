import React from 'react';

import Filter from '../Filter/filter';

import styles from './sidebar.module.scss';

const Sidebar = () => (
  <div className={styles.sidebar}>
    <Filter />
  </div>
);

export default Sidebar;