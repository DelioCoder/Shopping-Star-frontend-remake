'use client';
import React from 'react';
import { Button } from '@heroui/react';
type ButtonColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
interface Props {
    color: ButtonColor
}
export const AppButton = ({ color }: Props) => {
  return (
    <Button color={color}>click</Button>
  )
}
