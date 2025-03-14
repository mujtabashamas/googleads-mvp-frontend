import React from 'react';
import Accounts from './Accounts';
import Billing from './Billing';
const MenuSection = ({ selectedMenu, selectedItem }) => {
  // console.log(selectedItem);
  return (
    <div>
      {selectedItem.name === 'Account' && <Accounts />}
      {selectedItem.name === 'Billing' && <Billing />}
    </div>
  );
};

export default MenuSection;
