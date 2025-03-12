import React from 'react';
import UserProfile from './UserProfile';
import Billing from './Billing';
const MenuSection = ({ selectedMenu, selectedItem }) => {
  console.log(selectedItem);
  return (
    <div>
      {selectedItem.name === 'Account' && <UserProfile />}
      {selectedItem.name === 'Billing' && <Billing />}
    </div>
  );
};

export default MenuSection;
