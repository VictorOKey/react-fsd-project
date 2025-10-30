import { Button as ChakraButton, ButtonProps } from '@chakra-ui/react';
import React from 'react';

export const Button: React.FC<ButtonProps> = (props) => {
  return <ChakraButton colorScheme="blue" {...props} />;
};
