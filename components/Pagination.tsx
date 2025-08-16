'use client'

import { Box, ButtonGroup, IconButton, Pagination } from '@chakra-ui/react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { messages } from '@/messages'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function PaginationComponent({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <Box
      as="nav"
      role="navigation"
      aria-label={messages.a11y.pagination}
      py={6}
      display="flex"
      justifyContent="center"
    >
      <Pagination.Root 
        count={totalPages} 
        pageSize={1} 
        page={currentPage}
        onPageChange={(details) => onPageChange(details.page)}
      >
        <ButtonGroup variant="outline" size={{ base: "sm", md: "md" }}>
          <Pagination.PrevTrigger asChild>
            <IconButton aria-label={`${messages.navigation.previous} page`}>
              <LuChevronLeft />
            </IconButton>
          </Pagination.PrevTrigger>

          <Pagination.Items
            render={(page) => (
              <IconButton variant={{ base: "outline", _selected: "solid" }}>
                {page.value}
              </IconButton>
            )}
          />

          <Pagination.NextTrigger asChild>
            <IconButton aria-label={`${messages.navigation.next} page`}>
              <LuChevronRight />
            </IconButton>
          </Pagination.NextTrigger>
        </ButtonGroup>
      </Pagination.Root>
    </Box>
  )
}

// Keep the same export name for compatibility
export { PaginationComponent as Pagination }