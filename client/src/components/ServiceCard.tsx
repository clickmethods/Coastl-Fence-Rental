import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
  href: string;
}

export function ServiceCard({ title, description, icon, imageUrl, href }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-none shadow-md h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        {/* Image overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-4 left-4 z-20 bg-white p-3 rounded-lg shadow-lg">
          {icon}
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-primary">{title}</CardTitle>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <CardDescription className="text-base text-slate-600">
          {description}
        </CardDescription>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Link href={href}>
          <Button variant="ghost" className="p-0 text-primary font-semibold hover:bg-transparent hover:text-secondary flex items-center gap-2 group-hover:gap-3 transition-all">
            Learn More <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
