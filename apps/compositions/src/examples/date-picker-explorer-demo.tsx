"use client"

import { DatePicker } from "@chakra-ui/react"
import { LuCalendar } from "react-icons/lu"

export const DatePickerExplorerDemo = () => {
  return (
    <DatePicker.Root open maxWidth="24rem" alignItems="flex-start">
      <DatePicker.Label>Date of birth</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.IndicatorGroup>
          <DatePicker.Trigger>
            <LuCalendar />
          </DatePicker.Trigger>
        </DatePicker.IndicatorGroup>
      </DatePicker.Control>
      <DatePicker.Positioner>
        <DatePicker.Content>
          <DatePicker.Header />
          <DatePicker.DayView />
          <DatePicker.MonthView />
          <DatePicker.YearView />
        </DatePicker.Content>
      </DatePicker.Positioner>
    </DatePicker.Root>
  )
}
