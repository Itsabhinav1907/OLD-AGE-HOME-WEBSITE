import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight, Heart, Users, Utensils, Activity, MessageSquare, Award, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Warm Minimalism with Accessibility Focus
 * - Color Palette: Warm cream (#F5F1E8), Soft sage green (#A8B8A0), Terracotta (#D4845C)
 * - Typography: Georgia serif for headings, Open Sans 16pt for body
 * - Layout: Asymmetric card-based with generous spacing
 * - Accessibility: Large text, high contrast, generous spacing
 */

export default function Home() {
  const [expandedTestimonial, setExpandedTestimonial] = useState<number | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: ''
  });

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We have received your request to schedule a visit. We will contact you at ${formData.phone} to confirm the appointment.`);
    setFormData({ name: '', email: '', phone: '', date: '', message: '' });
    setShowScheduleModal(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Santhvana Seva</h1>
          <div className="flex gap-6 items-center">
            <a href="#about" className="text-base font-medium hover:text-primary transition hidden md:block">About</a>
            <a href="#services" className="text-base font-medium hover:text-primary transition hidden md:block">Services</a>
            <a href="#activities" className="text-base font-medium hover:text-primary transition hidden md:block">Activities</a>
            <a href="#contact" className="text-base font-medium hover:text-primary transition hidden md:block">Contact</a>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setShowScheduleModal(true)}>
              Schedule Visit
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
                Compassionate Care, Dignified Living
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Santhvana Seva Charitable Trust is dedicated to providing exceptional care and a vibrant community for seniors. We believe in honoring the wisdom and dignity of every resident through personalized care, meaningful activities, and genuine human connection.
              </p>
              <div className="flex gap-4 pt-4 flex-wrap">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setShowScheduleModal(true)}>
                  Schedule Visit
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/sw1xIROueXdCR6FxGSGDlJ/sandbox/YUBfKUhkqkqzlV7qPyZWfX-img-1_1771484745000_na1fn_aGVyby1jb21tdW5pdHktZ2F0aGVyaW5n.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvc3cxeElST3VlWGRDUjZGeEdTR0RsSi9zYW5kYm94L1lVQmZLVWhrcWtxemxWN3FQeVpXZlgtaW1nLTFfMTc3MTQ4NDc0NTAwMF9uYTFmbl9hR1Z5YnkxamIyMXRkVzVwZEhrdFoyRjBhR1Z5YVc1bi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=oEyNo3EvkFTE9zrK4JFTU6rRmNTgmWuQMWadJSBeDZjYHW6Zez-HFeKaccsTCMr6OWsyaLnwy52yUuSclhYhr1FdxGWBsCMZtNabUEmWjCTT6zp2byf24DtTLcQcQCmRG6ieE19EO2Ppt4SHKac0RoBPur1MzG50rTbPb4UZYTAPrsBgOo0Q~LE-2W0Kpy~tuWq8kalUEqWBCZSV4dZDR5TQfrP2t59ApTbFBds95g6qrv9Q9yQmwm7lmbv20MhL8pkzq2QpDwDe7oIY0fN4kagFTM1O5elJ1HjZiouJLFxn5oenfg9ImxipUs~BtDOfyEshywOFzwiH-8sI85xGzA__"
                alt="Santhvana Seva residents enjoying community activities"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">About Santhvana Seva</h2>
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                <p>
                  Santhvana Seva Charitable Trust was founded with a mission to provide compassionate, dignified care for seniors in our community. We believe that aging is a natural part of life and that every resident deserves respect, care, and meaningful engagement.
                </p>
                <p>
                  Our facility is designed with seniors in mind, featuring comfortable accommodations, accessible spaces, and a warm, welcoming environment. We combine professional healthcare with genuine human connection to create a community where residents thrive.
                </p>
                <p>
                  With a dedicated team of caregivers, nurses, and activity coordinators, we ensure that each resident receives personalized attention and support tailored to their unique needs and preferences.
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground">Certified Care</h4>
                    <p className="text-sm text-muted-foreground">Licensed and certified by health authorities</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground">Expert Staff</h4>
                    <p className="text-sm text-muted-foreground">Trained caregivers and healthcare professionals</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Heart className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground">Compassionate Care</h4>
                    <p className="text-sm text-muted-foreground">Personalized attention and genuine connection</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/sw1xIROueXdCR6FxGSGDlJ/sandbox/YUBfKUhkqkqzlV7qPyZWfX-img-2_1771484748000_na1fn_aGVyby1jYXJlLWFjdGl2aXRpZXM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvc3cxeElST3VlWGRDUjZGeEdTR0RsSi9zYW5kYm94L1lVQmZLVWhrcWtxemxWN3FQeVpXZlgtaW1nLTJfMTc3MTQ4NDc0ODAwMF9uYTFmbl9hR1Z5YnkxallYSmxMV0ZqZEdsMmFYUnBaWE0ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=T1ZNIVlFzcTFnpRvyMxBE0LJFZIflwpcyz~E2POwJvIXV-FPdleaw8QGZNWyuiD0dyHE1KgAnJlmZuF2MWx-chj7y4KJIDw8cd6bm6hpFUrgD8rsO9TjPUuXyz-7IIKxsyW8b2eTORSDXDQQ0qYqw58ljGmbyw1DACwEcFiavnn40JEIBZ23rP9aLexhG-Q6MgtJIFWSpHSd~33cMlTW9IXYGnM3UhwCuoiMpc~awgTEZ9Z7QUuoCYOfWvf2VH1omXq~la67dXAI2SRwiu21g80GuwdmnVVuIpeSJ3Gq~QMZ5DIwy1fhlvppfdlNbW1-eKUR-01XWXtEWAbBNvOcBQ__"
                alt="Caregiver providing compassionate care"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Services</h2>
            <p className="text-lg text-muted-foreground">
              We offer comprehensive care tailored to meet the unique needs of each resident.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Assisted Living",
                description: "Support with daily activities including bathing, dressing, and medication management",
                icon: Users,
                features: ["24/7 care assistance", "Personal hygiene support", "Medication management", "Mobility assistance"]
              },
              {
                title: "Memory Care",
                description: "Specialized care for residents with Alzheimers and other memory-related conditions",
                icon: Heart,
                features: ["Cognitive stimulation", "Safe environment", "Trained staff", "Therapeutic activities"]
              },
              {
                title: "Skilled Nursing",
                description: "Professional medical care provided by licensed nurses and healthcare professionals",
                icon: Award,
                features: ["Medical supervision", "Wound care", "Rehabilitation services", "Health monitoring"]
              },
              {
                title: "Nutritious Meals",
                description: "Balanced, delicious meals prepared with dietary preferences and restrictions in mind",
                icon: Utensils,
                features: ["Chef-prepared meals", "Dietary accommodations", "Nutritionist consultation", "Social dining"]
              },
              {
                title: "Recreational Activities",
                description: "Engaging programs designed to promote physical, mental, and social well-being",
                icon: Activity,
                features: ["Arts and crafts", "Exercise classes", "Cultural events", "Social gatherings"]
              },
              {
                title: "Wellness Programs",
                description: "Holistic health initiatives including fitness, therapy, and preventive care",
                icon: Heart,
                features: ["Yoga and tai chi", "Physical therapy", "Mental health support", "Preventive care"]
              }
            ].map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <Card key={idx} className="p-6 border-border hover:shadow-lg transition-all">
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-base text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm text-foreground">
                        <ChevronRight className="w-4 h-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Daily Activities & Programs</h2>
            <p className="text-lg text-muted-foreground">
              We believe in the importance of staying active and engaged. Our diverse programs promote physical health, mental stimulation, and social connection.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/sw1xIROueXdCR6FxGSGDlJ/sandbox/YUBfKUhkqkqzlV7qPyZWfX-img-3_1771484750000_na1fn_aGVyby13ZWxsbmVzcy1hY3Rpdml0aWVz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvc3cxeElST3VlWGRDUjZGeEdTR0RsSi9zYW5kYm94L1lVQmZLVWhrcWtxemxWN3FQeVpXZlgtaW1nLTNfMTc3MTQ4NDc1MDAwMF9uYTFmbl9hR1Z5YnkxM1pXeHNibVZ6Y3kxaFkzUnBkbWwwYVdWei5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VvOUUWnYNxPvi18NUayqM9tyKOUSF8VFf-cyhhRM93mluCzef9J7dUPbXSef-DG7kOzXgts9Cw2ztHSdHRQ92fuBzKmwJB-9m7XbhKof5WFV3Q7hbDK0iUqvjK5mGm0lDAcdEDovfd-sTsL8f52opUqRpORzWayyybiMsj34YCtjWECPLk~ETPyz~lODE5hD7sy~GgR--DzGj2HaGKhgpzNWkv01y90VllUpkOWi3duKBXm4Ja1oRzwoT79zSLieqD7ZeSwY-kOVK8PWrANX8AbFYAg01o1ghOP-VvfBGdhW8uxQ439eU05KYuD5gDu0BI5GJOTzVlBNOzHe6YONlg__"
                alt="Residents participating in wellness activities"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">Weekly Schedule Highlights</h3>
                <div className="space-y-3">
                  {[
                    { day: "Monday", activity: "Yoga & Stretching Class" },
                    { day: "Tuesday", activity: "Arts & Crafts Workshop" },
                    { day: "Wednesday", activity: "Garden & Nature Walk" },
                    { day: "Thursday", activity: "Music & Entertainment" },
                    { day: "Friday", activity: "Social Gathering & Games" },
                    { day: "Saturday", activity: "Family Visiting Hours" },
                    { day: "Sunday", activity: "Spiritual & Meditation Session" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-background rounded-lg border border-border">
                      <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-bold text-foreground">{item.day}</p>
                        <p className="text-sm text-muted-foreground">{item.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">What Families Say</h2>
            <p className="text-lg text-muted-foreground">
              Hear from residents and their families about their experiences at Santhvana Seva.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Mrs. Sharma",
                relation: "Resident",
                testimonial: "I feel so welcomed here. The staff treats me with such kindness and respect. I have made wonderful friends and enjoy the activities every day.",
                image: "https://private-us-east-1.manuscdn.com/sessionFile/sw1xIROueXdCR6FxGSGDlJ/sandbox/YUBfKUhkqkqzlV7qPyZWfX-img-1_1771484745000_na1fn_aGVyby1jb21tdW5pdHktZ2F0aGVyaW5n.png?x-oss-process=image/resize,w_200,h_200/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvc3cxeElST3VlWGRDUjZGeEdTR0RsSi9zYW5kYm94L1lVQmZLVWhrcWtxemxWN3FQeVpXZlgtaW1nLTFfMTc3MTQ4NDc0NTAwMF9uYTFmbl9hR1Z5YnkxamIyMXRkVzVwZEhrdFoyRjBhR1Z5YVc1bi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18yMDAsMl8yMDAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=oEyNo3EvkFTE9zrK4JFTU6rRmNTgmWuQMWadJSBeDZjYHW6Zez-HFeKaccsTCMr6OWsyaLnwy52yUuSclhYhr1FdxGWBsCMZtNabUEmWjCTT6zp2byf24DtTLcQcQCmRG6ieE19EO2Ppt4SHKac0RoBPur1MzG50rTbPb4UZYTAPrsBgOo0Q~LE-2W0Kpy~tuWq8kalUEqWBCZSV4dZDR5TQfrP2t59ApTbFBds95g6qrv9Q9yQmwm7lmbv20MhL8pkzq2QpDwDe7oIY0fN4kagFTM1O5elJ1HjZiouJLFxn5oenfg9ImxipUs~BtDOfyEshywOFzwiH-8sI85xGzA__"
              },
              {
                name: "Rajesh Kumar",
                relation: "Son of Resident",
                testimonial: "We were worried about placing our father here, but the care and attention he receives is exceptional. The staff keeps us updated and treats him like family.",
                image: "https://private-us-east-1.manuscdn.com/sessionFile/sw1xIROueXdCR6FxGSGDlJ/sandbox/YUBfKUhkqkqzlV7qPyZWfX-img-4_1771484750000_na1fn_aGVyby1mYW1pbHktdmlzaXQ.png?x-oss-process=image/resize,w_200,h_200/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvc3cxeElST3VlWGRDUjZGeEdTR0RsSi9zYW5kYm94L1lVQmZLVWhrcWtxemxWN3FQeVpXZlgtaW1nLTRfMTc3MTQ4NDc1MDAwMF9uYTFmbl9hR1Z5YnkxbVlXMXBiSGt0ZG1semFYUS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18yMDAsMl8yMDAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qCTeS6pwzRTtQXCPIJmU1KXggEhWfpqMpmNtdrHHHEvWOCs7nHYrFWTLavmk7M0Gjqvr92rxhYQ6a1y5WQmSoZCElSGjHr-aoZTuZjG82E3eEWHGckodQMDavnX0f4bnsvt9Q~jbrHkte~JoBgv-1tpVwBWjB~tHvckEGVymBeSHxM4jqH-KtMpQtu1qXErZybruozMiTCb2FyiFDOn09jHkLe-SeEPV~1dCgovOJL6lWUYGBwIIsR5-TZrF76UUFl6OI~-fleVzrQVDHb4JGKWt5-fXc5OCXcQbcfJQzAHp0LZaC2WuCNQ~GqIlvF6LW~47b664BnHQwiHVcxanEA__"
              },
              {
                name: "Dr. Priya Patel",
                relation: "Healthcare Professional",
                testimonial: "The facility maintains high standards of care. The medical team is professional and responsive to residents health needs.",
                image: "https://private-us-east-1.manuscdn.com/sessionFile/sw1xIROueXdCR6FxGSGDlJ/sandbox/YUBfKUhkqkqzlV7qPyZWfX-img-2_1771484748000_na1fn_aGVyby1jYXJlLWFjdGl2aXRpZXM.png?x-oss-process=image/resize,w_200,h_200/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvc3cxeElST3VlWGRDUjZGeEdTR0RsSi9zYW5kYm94L1lVQmZLVWhrcWtxemxWN3FQeVpXZlgtaW1nLTJfMTc3MTQ4NDc0ODAwMF9uYTFmbl9hR1Z5YnkxallYSmxMV0ZqZEdsMmFYUnBaWE0ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMjAwLGhfMjAwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=T1ZNIVlFzcTFnpRvyMxBE0LJFZIflwpcyz~E2POwJvIXV-FPdleaw8QGZNWyuiD0dyHE1KgAnJlmZuF2MWx-chj7y4KJIDw8cd6bm6hpFUrgD8rsO9TjPUuXyz-7IIKxsyW8b2eTORSDXDQQ0qYqw58ljGmbyw1DACwEcFiavnn40JEIBZ23rP9aLexhG-Q6MgtJIFWSpHSd~33cMlTW9IXYGnM3UhwCuoiMpc~awgTEZ9Z7QUuoCYOfWvf2VH1omXq~la67dXAI2SRwiu21g80GuwdmnVVuIpeSJ3Gq~QMZ5DIwy1fhlvppfdlNbW1-eKUR-01XWXtEWAbBNvOcBQ__"
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6 border-border hover:shadow-lg transition-all cursor-pointer" onClick={() => setExpandedTestimonial(expandedTestimonial === idx ? null : idx)}>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.relation}</p>
                  </div>
                </div>
                <p className="text-base text-foreground leading-relaxed">"{testimonial.testimonial}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-primary text-lg">★</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Get In Touch</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Have questions about our services? We would love to hear from you. Contact us today to schedule a visit or learn more about Santhvana Seva.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground text-lg">Phone</p>
                    <p className="text-base text-muted-foreground">+91 81059 63919</p>
                    <p className="text-base text-muted-foreground">+91 97384 13970</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground text-lg">Email</p>
                    <p className="text-base text-muted-foreground">santhvanaseva@gmail.com</p>
                    <p className="text-sm text-muted-foreground">We will respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground text-lg">Address</p>
                    <p className="text-base text-muted-foreground">509 Samarpan EA Road, Ideal Homes Society</p>
                    <p className="text-base text-muted-foreground">Near Gopalan Arcade Mall, RR Nagar</p>
                    <p className="text-base text-muted-foreground">Bengaluru, Karnataka 560098</p>
                    <p className="text-sm text-muted-foreground">Visiting hours: 10 AM - 6 PM daily</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground w-full md:w-auto" onClick={() => setShowScheduleModal(true)}>
                Schedule a Visit
              </Button>
            </div>

            <div className="bg-background p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">Quick Inquiry Form</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-base font-medium text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+91 81059 63919"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-foreground mb-2">Message</label>
                  <textarea
                    className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Experience the warmth, care, and community that Santhvana Seva offers. Schedule a visit today and see for yourself why our residents and families trust us.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100" onClick={() => setShowScheduleModal(true)}>
              Schedule a Tour
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary/90" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Schedule Visit Modal */}
      <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Schedule a Visit</DialogTitle>
            <DialogDescription>
              Fill out the form below and we will contact you to confirm your visit to Santhvana Seva.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleScheduleSubmit} className="space-y-4">
            <div>
              <label className="block text-base font-medium text-foreground mb-2">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-foreground mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-foreground mb-2">Phone *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-foreground mb-2">Preferred Visit Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-foreground mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                rows={3}
                placeholder="Tell us about your needs..."
              ></textarea>
            </div>
            <div className="flex gap-4 justify-end pt-4">
              <Button type="button" variant="outline" onClick={() => setShowScheduleModal(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Request Visit
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4 text-lg">Santhvana Seva</h4>
              <p className="text-sm text-muted-foreground">
                Providing compassionate care and dignified living for seniors in our community.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-primary transition">About Us</a></li>
                <li><a href="#services" className="hover:text-primary transition">Services</a></li>
                <li><a href="#activities" className="hover:text-primary transition">Activities</a></li>
                <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Assisted Living</a></li>
                <li><a href="#" className="hover:text-primary transition">Memory Care</a></li>
                <li><a href="#" className="hover:text-primary transition">Skilled Nursing</a></li>
                <li><a href="#" className="hover:text-primary transition">Wellness Programs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Contact</h4>
              <p className="text-sm text-muted-foreground mb-2">Phone: +91 81059 63919 / +91 97384 13970</p>
              <p className="text-sm text-muted-foreground mb-2">Email: santhvanaseva@gmail.com</p>
              <p className="text-sm text-muted-foreground">Hours: 10 AM - 6 PM daily</p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Santhvana Seva Charitable Trust. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
