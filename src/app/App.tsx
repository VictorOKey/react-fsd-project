import { Box, Heading, Text, Button } from '@chakra-ui/react';
import React from 'react';

export const App = () => {
  const handleClick = () => {
    alert('Привет! Да! Катя так и сделает');
  };

  return (
    <Box p={8}>
      <Heading as="h1" size="2xl" mb={4}>
        Мой React Проект
      </Heading>
      <Text fontSize="lg" mb={6}>
        Проект успешно запущен. Катя поставит 5 за ТК?
      </Text>
      <Button colorScheme="blue" onClick={handleClick}>
        Узнай ответ
      </Button>
    </Box>
  );
};
