import { User, Target, Scale, Ruler, Calendar, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWellness } from '@/contexts/WellnessContext';
import { Layout } from '@/components/wellness/Layout';
import { UserProfile } from '@/types/wellness';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const { profile, setProfile, wellnessScore } = useWellness();
  const [formData, setFormData] = useState<UserProfile>(profile);
  const { toast } = useToast();

  const handleSave = () => {
    setProfile(formData);
    toast({
      title: "Profile Updated",
      description: "Your wellness profile has been saved successfully.",
    });
  };

  const goalOptions = [
    { value: 'general_wellness', label: 'General Wellness' },
    { value: 'weight_loss', label: 'Weight Loss' },
    { value: 'stress_reduction', label: 'Stress Reduction' },
    { value: 'better_sleep', label: 'Better Sleep' },
    { value: 'fitness', label: 'Fitness & Strength' },
  ];

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Profile Settings</h1>
        <p className="text-muted-foreground mt-2">
          Customize your profile to get personalized wellness recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Form */}
        <div className="lg:col-span-2">
          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-display">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                    placeholder="Your age"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight" className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-muted-foreground" />
                    Weight (kg)
                  </Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) || 0 })}
                    placeholder="Weight in kg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height" className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-muted-foreground" />
                    Height (cm)
                  </Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) || 0 })}
                    placeholder="Height in cm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal" className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-muted-foreground" />
                  Wellness Goal
                </Label>
                <Select
                  value={formData.goal}
                  onValueChange={(value: UserProfile['goal']) => setFormData({ ...formData, goal: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your goal" />
                  </SelectTrigger>
                  <SelectContent>
                    {goalOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleSave} className="w-full gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Profile Summary */}
        <div className="space-y-6">
          <Card className="card-shadow border-border overflow-hidden">
            <div className="wellness-gradient p-6 text-white">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">{profile.name.charAt(0)}</span>
              </div>
              <h3 className="text-xl font-display font-semibold text-center">{profile.name}</h3>
              <p className="text-white/80 text-center text-sm mt-1">
                {goalOptions.find(g => g.value === profile.goal)?.label}
              </p>
            </div>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <ProfileStat label="Age" value={`${profile.age} years`} />
                <ProfileStat label="Weight" value={`${profile.weight} kg`} />
                <ProfileStat label="Height" value={`${profile.height} cm`} />
                <ProfileStat label="BMI" value={calculateBMI(profile.weight, profile.height)} />
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-display">Wellness Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{wellnessScore}</div>
                <p className="text-sm text-muted-foreground mt-1">Current Score</p>
                <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${wellnessScore}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

function calculateBMI(weight: number, height: number): string {
  if (!weight || !height) return 'N/A';
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return bmi.toFixed(1);
}
