"use client";

import React from "react";
import { HStack, VStack, Text, Box } from "@chakra-ui/react";

/** Propiedades para renderizar un ítem de detalle visual */
interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

/**
 * Componente visual que renderiza un bloque de información clave-valor con ícono asociado.
 * Ideal para vistas de detalle y resúmenes estructurados.
 */
export const DetailItem = ({ icon, label, value }: DetailItemProps) => (
  <HStack gap={3} align="start">
    <Box color="#23272f" mt="1">
      {icon}
    </Box>
    <VStack align="start" gap={0}>
      <Text fontSize="10px" fontWeight="bold" color="#23272f">
        {label}
      </Text>
      <Text fontSize="sm" color="#23272f" fontWeight="medium">
        {value}
      </Text>
    </VStack>
  </HStack>
);
