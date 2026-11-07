import { Event } from "@/types/event";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Users, Calendar, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

interface EventCardProps {
  event: Event;
}

const categoryColors: Record<string, string> = {
  Academic: "bg-blue-50 text-blue-700 border-blue-200",
  Sports: "bg-green-50 text-green-700 border-green-200",
  "Career Services": "bg-purple-50 text-purple-700 border-purple-200",
  Social: "bg-pink-50 text-pink-700 border-pink-200",
  "Arts & Culture": "bg-orange-50 text-orange-700 border-orange-200",
  Technical: "bg-slate-50 text-slate-700 border-slate-200",
};

const EventCard = ({ event }: EventCardProps) => {
  const [isRsvped, setIsRsvped] = useState(event.isRsvped || false);

  const handleRsvp = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsRsvped(!isRsvped);
  };

  return (
    <Link to={`/event/${event.id}`}>
      <Card className="border h-full flex flex-col hover:border-primary/40">
        <CardHeader className="space-y-3 flex-1">
          <div className="flex items-start justify-between gap-2">
            <Badge
              variant="outline"
              className={categoryColors[event.category] || ""}
            >
              {event.category}
            </Badge>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleRsvp}
            >
              <Heart
                className={`w-4 h-4 ${
                  isRsvped ? "fill-red-500 text-red-500" : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>

          <h3 className="text-lg font-semibold text-foreground line-clamp-2">
            {event.title}
          </h3>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{event.location}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 shrink-0" />
            <span>
              {event.startTime} - {event.endTime}
            </span>
          </div>

          {event.capacity && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4 shrink-0" />
              <span>
                {event.registered || 0} / {event.capacity} registered
              </span>
            </div>
          )}

          <p className="text-xs text-muted-foreground pt-1">
            Organized by{" "}
            <span className="font-medium text-foreground">{event.organizer}</span>
          </p>
        </CardContent>

        <CardFooter>
          <Button
            className="w-full"
            variant={isRsvped ? "secondary" : "default"}
            onClick={handleRsvp}
          >
            <Calendar className="w-4 h-4 mr-2" />
            {isRsvped ? "RSVP Confirmed" : "RSVP Now"}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default EventCard;
