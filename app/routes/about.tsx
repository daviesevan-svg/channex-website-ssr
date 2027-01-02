import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageMeta } from "@/lib/seo";
import { Code2, Users, Globe, Target, Award, ArrowRight, Building, Home, Calendar, MapPin, Zap, Shield, Lightbulb, Handshake } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/about";
import {
  CHANNEL_CONNECTION_COUNT,
  HOTEL_PROPERTY_COUNT,
  OTA_CHANNEL_COUNT,
  PMS_COUNT,
  VR_LISTING_COUNT,
  approx,
} from "@/data/counts";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "About Channex | White-label Channel Manager API for PMS",
      description:
        "Learn about Channex, the white-label channel manager API helping PMS systems connect to OTAs like Booking.com, Airbnb, and Expedia.",
    },
    location,
  );

const About = () => {
  const stats = [{
    number: `${OTA_CHANNEL_COUNT}+`,
    label: "OTA Partners",
    icon: Globe,
    description: "Connected to the world's leading booking platforms"
  }, {
    number: approx(HOTEL_PROPERTY_COUNT),
    label: "Hotel properties",
    icon: Building,
    description: "Live on the platform through our partners"
  }, {
    number: approx(VR_LISTING_COUNT),
    label: "Vacation rental listings",
    icon: Home,
    description: "Short-term rentals, cabins, campsites and glamping"
  }, {
    number: approx(CHANNEL_CONNECTION_COUNT),
    label: "Channel connections",
    icon: Shield,
    description: "Live property-to-channel links kept in sync"
  }];

  const values = [{
    icon: Code2,
    title: "Developer First",
    description: "We build APIs that developers love to work with. Clean, well-documented, and reliable."
  }, {
    icon: Handshake,
    title: "Partnership Focused",
    description: "We sell through software, never direct to hotels. Your product stays the one your customers rely on; we just make it better connected."
  }, {
    icon: Target,
    title: "White Label by Design",
    description: "Your brand stays front and center. We remain invisible while powering your connections behind the scenes."
  }, {
    icon: Zap,
    title: "Global Scale",
    description: "From boutique hotels to enterprise chains, our infrastructure scales to meet any demand worldwide."
  }];

  const teamMembers = [{
    name: "Evan Davies",
    role: "CEO & Co-Founder",
    bio: "Former hotelier. Built his own PMS in 2015 and sold it in 2019 — Channex is the channel manager he wanted back then.",
    image: "/lovable-uploads/578448c6-4f90-414e-bbbd-a0d0d3ee17f2.webp"
  }, {
    name: "Andrew Yudin",
    role: "CTO & Co-Founder",
    bio: "API architecture expert who's built scalable systems for millions of bookings.",
    image: "/lovable-uploads/c4fc7035-fd21-4f38-a290-7b8ae1bb38f9.webp"
  }, {
    name: "Andrew Mamotko",
    role: "Senior Developer",
    bio: "15 years experience building enterprise integrations and scalable solutions.",
    image: "/lovable-uploads/2bba953c-5623-4d9e-9fd9-fd30a724a83a.webp"
  }, {
    name: "Andrew Sokolov",
    role: "Senior Developer",
    bio: "Over 15 years experience in Front End development and secure system design.",
    image: "/lovable-uploads/0a736d36-ed1f-4265-b5e6-c267de944708.webp"
  }, {
    name: "Dawwalee Davies (Tikky)",
    role: "Co-Founder",
    bio: "Deep knowledge of the hotel industry.",
    image: "/lovable-uploads/b27de44c-9399-4ca2-aa2e-9d7990932c5a.webp"
  }, {
    name: "Paloma Sanchez",
    role: "Head of Partnerships",
    bio: "Over 15 years experience in sales and partnerships in hotel technology.",
    image: "/lovable-uploads/72ae10b3-884b-4f73-8f5a-1d2acb353b9d.webp"
  }, {
    name: "Dmitry Krakosevich",
    role: "Senior Developer",
    bio: "Deep experience in integrations with PMS and OTA.",
    image: "/lovable-uploads/c1982ae2-6167-4942-8ed6-7d753e056b5e.webp"
  }, {
    name: "Sergey Kurmaev",
    role: "Senior DevOps",
    bio: "Automating pipelines, scaling infrastructure, and championing reliability across cloud platforms.",
    image: "/lovable-uploads/f5dcca07-0e62-4c9f-8548-d08cee857114.webp"
  }];

  const milestones = [
    { year: "2015", title: "The problem, first-hand", description: "Our founder builds his own PMS while running hotels — and hits the channel-manager wall" },
    { year: "2019", title: "PMS sold", description: "The PMS is sold in December, but the connectivity gap it exposed is still there" },
    { year: "2020", title: "Channex founded", description: "Launched in January to build the channel manager that PMS had needed: modern API, per-property pricing, wholesale only" },
    { year: "2022", title: "Enterprise scale", description: "Hundreds of PMS integrations live, serving properties around the clock" },
    { year: "Today", title: `${PMS_COUNT}+ PMS partners`, description: `${OTA_CHANNEL_COUNT} booking channels behind one API, serving partners worldwide` }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section - Enhanced */}
      <section className="pt-32 pb-20 bg-primary text-white">
        
        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="space-y-8 max-w-5xl">
            <div className="eyebrow !text-white">
              <Lightbulb size={16} />
              Our Story
            </div>
            
            <h1 className="text-[2.75rem] sm:text-6xl lg:text-8xl tracking-[-0.03em] font-semibold text-white leading-none">
              Connecting the
              <span className="text-signal"> Hospitality</span>{" "}
               Ecosystem
            </h1>
            
            <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
              We're on a mission to make OTA connectivity seamless for everyone who builds the software a property runs on — commercial PMS vendors and hotel groups building their own — so properties can focus on what they do best: creating great guest experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={stat.label} 
                className="border border-border bg-card hover:border-primary/30 transition-all duration-300 group"
              >
                {/* Tighter padding and type below `sm`: in two columns at
                    375px a card has ~95px for content and "100,000+" at 36px
                    needs ~160px, which widened the whole page. */}
                <CardContent className="p-5 sm:p-8 space-y-4">
                  <div className="p-4 bg-accent rounded-xl w-fit">
                    <stat.icon size={28} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-4xl font-display font-semibold text-foreground">{stat.number}</div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">{stat.label}</div>
                    <p className="text-xs text-muted-foreground/70 mt-2">{stat.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section - Redesigned */}
      <section className="py-24 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="eyebrow">
                  Our Mission
                </div>
                <h2 className="text-4xl lg:text-5xl font-semibold text-foreground leading-none">
                  Simplifying Hospitality Tech
                </h2>
              </div>
              
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The hospitality industry should be about creating great guest experiences — not struggling with technical integrations. We believe Property Management System providers should focus on what they do best: building powerful, user-friendly PMS platforms.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  That's why we created Channex: the invisible infrastructure that connects your PMS to the world's leading booking platforms. We handle the complexity of OTA integrations, so you can deliver seamless connectivity without the hassle.
                </p>
              </div>
              
              <Button className="w-fit" asChild>
                <a href="https://docs.channex.io/" target="_blank" rel="noopener noreferrer">
                  Explore Our API
                  <ArrowRight size={16} className="ml-2" />
                </a>
              </Button>
            </div>
            
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent rounded-lg flex-shrink-0">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      Built by a hotelier who'd already built a PMS
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Our founder built his own property management system in 2015 while running
                      hotels, and sold it in December 2019. The hardest part was never the PMS — it
                      was the channel managers it had to plug into: expensive, no modern API worth
                      the name, and unwilling to bend to fit the product. Channex opened in January
                      2020 to be the thing he'd needed.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent rounded-lg flex-shrink-0">
                    <Target size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">Developer-Centric Approach</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Every decision we make is viewed through the lens of developer experience. If it's not simple, fast, and reliable, it doesn't ship.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Enhanced Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center space-y-6 mb-20">
            <div className="eyebrow">
              Core Values
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold text-foreground">
              What We Stand For
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we build and every partnership we form.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card 
                key={value.title} 
                className="border border-border hover:border-primary/30 transition-all duration-300 bg-card group overflow-hidden"
              >
                <CardContent className="p-8 space-y-6 relative z-10">
                  <div className="p-4 bg-primary/10 rounded-xl w-fit">
                    <value.icon size={28} className="text-primary" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center space-y-6 mb-20">
            <div className="eyebrow">
              Our Journey
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold text-foreground">
              Milestones & Growth
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="relative">
                <Card className="border border-border hover:border-primary/30 transition-all duration-300 h-full bg-card">
                  <CardContent className="p-8 space-y-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-display font-semibold text-primary">
                        {milestone.year}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                  </CardContent>
                </Card>
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section - Enhanced */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center space-y-6 mb-20">
            <div className="eyebrow">
              Meet the Team
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold text-foreground">
              Industry Veterans & Innovators
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We've been in your shoes and understand the challenges you face. Our team brings decades of combined experience in hospitality tech.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card 
                key={member.name} 
                className="border border-border hover:border-primary/30 transition-all duration-300 bg-card overflow-hidden group"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="relative overflow-hidden rounded-xl">
                    {member.image ? (
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="w-full h-48 bg-primary flex items-center justify-center">
                        <span className="text-white font-bold text-4xl">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium text-sm">{member.role}</p>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action - Enhanced */}
      <section className="py-24 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="bg-primary rounded-lg p-8 sm:p-12 lg:p-20 text-center text-white">
            
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl lg:text-5xl font-semibold leading-none">
                Ready to Transform Your OTA Connectivity?
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Join hundreds of PMS providers who trust Channex to power their channel management and drive revenue growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" variant="secondary" className="bg-signal text-ink hover:bg-white" asChild>
                  <Link to="/start-integration">
                    Start Integration
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
                <Button size="lg" variant="ghost" className="border border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white" asChild>
                  <Link to="/contact">Schedule a Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
