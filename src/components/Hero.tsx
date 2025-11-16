import { Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { categories } from '@/data/mockData';

export function Hero() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange/5 via-purple/5 to-blue/5 -z-10" />
      
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="heading-xl mb-6">
          Co-Creating Your Vision,{' '}
          <span className="text-orange">One Step at a Time</span>
        </h1>
        
        <p className="body-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Streamline your workflow and boost your productivity with our intuitive platform. Get started today.
        </p>

        <div className="flex gap-2 max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-2">
          <div className="flex-1 flex items-center gap-2 px-3 border-r">
            <Search size={20} className="text-muted-foreground" />
            <Input 
              placeholder="Search" 
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          
          <Select defaultValue={categories[0]}>
            <SelectTrigger className="w-[180px] border-0 focus:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button className="bg-orange hover:bg-orange/90 text-white">
            Search
          </Button>
        </div>
      </div>
    </section>
  );
}