import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import React from 'react';

import { App } from './App';

export const AppProvider = () => {
  return (
    <ChakraProvider value={defaultSystem}>
      <App />
    </ChakraProvider>
  );
};
