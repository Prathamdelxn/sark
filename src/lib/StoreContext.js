"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { customers as initialCustomers, recentOrders as initialOrders } from './mockData';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [orders, setOrders] = useState(initialOrders);

  const addCustomerAndOrder = (customerData, cartItems, total) => {
    let existingCustomer = customers.find(c => c.phone === customerData.phone || c.email === customerData.email);
    
    if (existingCustomer) {
      setCustomers(customers.map(c => 
        c.id === existingCustomer.id 
          ? { ...c, totalSpent: c.totalSpent + total, orders: c.orders + 1, lastVisit: new Date().toISOString().split('T')[0] }
          : c
      ));
    } else {
      const newCustomer = {
        id: `CUST-${String(customers.length + 1).padStart(2, '0')}`,
        name: customerData.name,
        email: customerData.email,
        phone: customerData.phone,
        totalSpent: total,
        orders: 1,
        lastVisit: new Date().toISOString().split('T')[0],
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
      };
      setCustomers([newCustomer, ...customers]);
    }

    const newOrder = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      customer: customerData.name,
      total: `₹${total.toLocaleString('en-IN')}`,
      status: 'Completed',
      date: new Date().toISOString().split('T')[0],
      items: cartItems
    };
    setOrders([newOrder, ...orders]);
  };

  return (
    <StoreContext.Provider value={{ customers, orders, addCustomerAndOrder }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
