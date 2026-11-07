import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Trophy, Star, TrendingUp, Calendar } from "lucide-react";

const Leaderboard = () => {
  const clubs = [
    {
      id: "1",
      name: "Tech Club",
      rating: 4.8,
      totalReviews: 156,
      eventsHosted: 24,
      category: "Technical",
      trend: "+0.3",
    },
    {
      id: "2",
      name: "Fine Arts Society",
      rating: 4.7,
      totalReviews: 132,
      eventsHosted: 31,
      category: "Arts & Culture",
      trend: "+0.2",
    },
    {
      id: "3",
      name: "Athletics Department",
      rating: 4.6,
      totalReviews: 198,
      eventsHosted: 42,
      category: "Sports",
      trend: "+0.1",
    },
    {
      id: "4",
      name: "Career Services",
      rating: 4.5,
      totalReviews: 210,
      eventsHosted: 18,
      category: "Career Services",
      trend: "0.0",
    },
    {
      id: "5",
      name: "International Students Association",
      rating: 4.4,
      totalReviews: 89,
      eventsHosted: 15,
      category: "Social",
      trend: "+0.4",
    },
  ];

  const getRankBadge = (index: number) => {
    if (index === 0) return <Trophy className="w-5 h-5 text-yellow-600" />;
    if (index === 1) return <Trophy className="w-5 h-5 text-gray-500" />;
    if (index === 2) return <Trophy className="w-5 h-5 text-amber-700" />;
    return <span className="text-muted-foreground font-semibold">{index + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-white py-6">
        <div className="container mx-auto px-4">
          <Link to="/">
            <Button variant="ghost" className="mb-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Events
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Club Leaderboard</h1>
              <p className="text-muted-foreground mt-1">
                Clubs ranked by student ratings and events hosted
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                Rankings use average student ratings, number of reviews, and how
                many events each club has hosted.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {clubs.map((club, index) => (
              <Card key={club.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border bg-muted">
                      {getRankBadge(index)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-lg font-semibold">{club.name}</h3>
                          <Badge variant="outline" className="mt-1">
                            {club.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <TrendingUp className="w-4 h-4" />
                          <span className="font-medium">{club.trend}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-600 fill-yellow-600" />
                          <div>
                            <p className="font-semibold">{club.rating}</p>
                            <p className="text-xs text-muted-foreground">
                              {club.totalReviews} reviews
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="font-semibold">{club.eventsHosted}</p>
                            <p className="text-xs text-muted-foreground">
                              Events hosted
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end">
                          <Button variant="outline" size="sm">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">How Rankings Work</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-sm">Student Reviews</p>
                  <p className="text-xs text-muted-foreground">
                    Average rating from post-event feedback
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-sm">Event Quality</p>
                  <p className="text-xs text-muted-foreground">
                    How consistently a club runs good events
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-sm">Trend</p>
                  <p className="text-xs text-muted-foreground">
                    Change in rating compared to last month
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
