'use client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TrendingUp, TrendingDown, CircleDollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const currentPrices = [
  { crop: "Wheat", price: "₹2,275 / Quintal", trend: "up" },
  { crop: "Paddy", price: "₹2,183 / Quintal", trend: "down" },
  { crop: "Maize", price: "₹1,970 / Quintal", trend: "up" },
];

const nearbyMandis = [
  { name: "Anaj Mandi, Ambala", distance: "15 km" },
  { name: "Grain Market, Patiala", distance: "32 km" },
  { name: "Sabzi Mandi, Chandigarh", distance: "45 km" },
];

export function MandiPrices() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <CircleDollarSign className="text-primary"/> Current Market Prices
          </CardTitle>
          <CardDescription>
            Live prices for key crops in your region. (Mock Data)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Crop</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentPrices.map((item) => (
                <TableRow key={item.crop}>
                  <TableCell className="font-medium">{item.crop}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell className="text-right">
                    {item.trend === "up" ? (
                      <span className="flex items-center justify-end text-chart-2">
                        <TrendingUp className="mr-1 h-4 w-4" /> Up
                      </span>
                    ) : (
                      <span className="flex items-center justify-end text-destructive">
                        <TrendingDown className="mr-1 h-4 w-4" /> Down
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Price Trend Analysis</CardTitle>
            <CardDescription>Predicted best selling time. (Feature in development)</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground pt-10">
            <p>AI-powered price trend chart will be displayed here.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Nearby Mandis</CardTitle>
            <CardDescription>Find the best markets near you. (Mock Data)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {nearbyMandis.map(mandi => (
                <div key={mandi.name} className="flex justify-between items-center">
                  <span>{mandi.name}</span>
                  <Badge variant="secondary">{mandi.distance}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
