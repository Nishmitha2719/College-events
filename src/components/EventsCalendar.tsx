import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface EventsCalendarProps {
  selectedDate: Date | undefined;
  setSelectedDate: (date: Date | undefined) => void;
}

const EventsCalendar = ({ selectedDate, setSelectedDate }: EventsCalendarProps) => {
  const [eventDates, setEventDates] = useState<Date[]>([]);

  useEffect(() => {
    const loadEventDates = async () => {
      try {
        const { data, error } = await supabase
          .from("events")
          .select("event_date")
          .eq("status", "approved");

        if (error) throw error;

        const dates = (data || []).map(event => new Date(event.event_date));
        setEventDates(dates);
      } catch (error) {
        console.error("Failed to load event dates:", error);
      }
    };

    loadEventDates();
  }, []);

  return (
    <Card className="shadow-md border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          Select Date
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          className="rounded-md border-0"
          modifiers={{
            hasEvents: eventDates
          }}
          modifiersStyles={{
            hasEvents: {
              backgroundColor: "hsl(var(--primary))",
              color: "hsl(var(--primary-foreground))",
              fontWeight: "bold"
            }
          }}
        />
      </CardContent>
    </Card>
  );
};

export default EventsCalendar;
