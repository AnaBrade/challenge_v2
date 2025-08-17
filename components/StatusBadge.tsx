'use client'

import { Badge } from '@chakra-ui/react'

interface StatusBadgeProps {
  status: string
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Alive':
        return 'green'
      case 'Dead':
        return 'red'
      default:
        return 'gray'
    }
  }

  return (
    <Badge 
      colorPalette={getStatusBadgeColor(status)}
      width="fit-content"
    >
      {status}
    </Badge>
  )
}