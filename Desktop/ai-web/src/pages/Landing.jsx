import './Landing.css';
import '../styles/animations.css';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button, ButtonGroup } from '../components/Button';
import { Card } from '../components/Card';
import { Section, SectionContainer, SectionHeader, Grid } from '../components/Section';
import { useParallax, useScrollAnimation } from '../hooks/useAnimation';

export const Landing = () => {
  const [heroRef, heroOffset] = useParallax(0.2);
  const [featuresRef, featuresVisible] = useScrollAnimation(0);
  const [statsRef, statsVisible] = useScrollAnimation(0);
  const [testimonialsRef, testimonialsVisible] = useScrollAnimation(0);
  const [pricingRef, pricingVisible] = useScrollAnimation(0);

  return (
    <div className="page">
      <Header />

      <Section size="lg" variant="gradient" className="hero-section" ref={heroRef}>
        <SectionContainer>
          <div className="hero-content" style={{ transform: `translateY(${heroOffset * 0.2}px)` }}>
            <div className="hero-text">
              <h1 className="hero-title">
                AI-Powered Productivity, <span className="gradient-text">Redefined</span>
              </h1>
              <p className="hero-subtitle">
                Harness the power of artificial intelligence to transform how your team works. Automate
                workflows, boost creativity, and achieve more in less time.
              </p>
              <ButtonGroup>
                <Button size="lg">Get Started Free</Button>
                <Button variant="outline" size="lg">
                  Watch Demo
                </Button>
              </ButtonGroup>
              <p className="hero-cta">✓ No credit card required • 14-day free trial • Cancel anytime</p>
            </div>

            <div className="hero-visual">
              <div className="hero-placeholder">
                <div className="placeholder-content">
                  <div className="floating-card card-1">
                    <div className="card-dot"></div>
                    <div className="card-text">✨ Smart Workflows</div>
                  </div>
                  <div className="floating-card card-2">
                    <div className="card-dot"></div>
                    <div className="card-text">⚡ Real-time Sync</div>
                  </div>
                  <div className="floating-card card-3">
                    <div className="card-dot"></div>
                    <div className="card-text">🎯 Advanced Analytics</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="trust-badges">
            <span>Trusted by 5000+ teams worldwide</span>
            <div className="company-logos">
              <span>TechCorp</span>
              <span>InnovateCo</span>
              <span>FutureAI</span>
              <span>CloudLabs</span>
              <span>DataHub</span>
            </div>
          </div>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="default" id="features" ref={featuresRef}>
        <SectionContainer>
          <SectionHeader
            title="Powerful Features"
            subtitle="Everything you need to supercharge your productivity and collaborate seamlessly"
          />

          <Grid columns={3}>
            {[
              {
                icon: '🚀',
                title: 'Smart Automation',
                desc: 'Automate repetitive tasks and focus on what matters most.',
              },
              {
                icon: '🧠',
                title: 'AI-Assisted Writing',
                desc: 'Generate, refine, and improve your content with advanced AI.',
              },
              {
                icon: '🔗',
                title: 'Seamless Integration',
                desc: 'Connect with your favorite tools and workflows effortlessly.',
              },
              {
                icon: '📊',
                title: 'Real-Time Analytics',
                desc: 'Gain instant insights into your team productivity and performance.',
              },
              {
                icon: '🔒',
                title: 'Enterprise Security',
                desc: 'Bank-level encryption and compliance for peace of mind.',
              },
              {
                icon: '👥',
                title: 'Team Collaboration',
                desc: 'Work together in real-time with powerful collaboration tools.',
              },
            ].map((feature, idx) => (
              <Card
                key={idx}
                variant="default"
                padding="lg"
                className={`${featuresVisible ? 'animate-fade-up' : ''} delay-${idx + 50}`}
              >
                <div className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h4 className="feature-title">{feature.title}</h4>
                  <p className="feature-desc">{feature.desc}</p>
                  <a href="#" className="feature-link">
                    Learn more →
                  </a>
                </div>
              </Card>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="light">
        <SectionContainer>
          <SectionHeader
            title="See It In Action"
            subtitle="Discover how AI-web transforms your daily workflow"
          />

          <div className="showcase-container">
            <Card variant="elevated" padding="lg" className="showcase-card">
              <div className="showcase-placeholder">
                <div className="placeholder-grid">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="placeholder-item"></div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </SectionContainer>
      </Section>

      <Section size="md" variant="featured" ref={statsRef}>
        <SectionContainer>
          <div className="stats-grid">
            {[
              { number: '500K+', label: 'Active Users' },
              { number: '99.9%', label: 'Uptime SLA' },
              { number: '2.5B+', label: 'Tasks Automated' },
              { number: '47%', label: 'Time Saved' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`stat-item ${statsVisible ? 'count-animate' : ''}`}
                style={{ animationDelay: `${idx * 500}ms` }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="default" ref={testimonialsRef}>
        <SectionContainer>
          <SectionHeader
            title="Loved by Teams"
            subtitle="See what industry leaders are saying about AIPulse"
          />

          <Grid columns={3}>
            {[
              {
                quote:
                  "AIPulse has completely transformed how our team collaborates. We've cut our project delivery time in half.",
                author: 'Sarah Chen',
                role: 'CEO, TechVenture',
                avatar: '👩‍💼',
              },
              {
                quote:
                  'The AI-powered automation has freed up our team from tedious work. The difference is remarkable.',
                author: 'Marcus Johnson',
                role: 'Product Lead, InnovateCo',
                avatar: '👨‍💻',
              },
              {
                quote:
                  'Best investment we made this year. The ROI within 3 months was beyond our expectations.',
                author: 'Elena Rodriguez',
                role: 'CTO, CloudLabs',
                avatar: '👩‍🔬',
              },
            ].map((testimonial, idx) => (
              <Card
                key={idx}
                variant="premium"
                padding="lg"
                className={`${testimonialsVisible ? 'animate-fade-up' : ''} delay-${idx + 50}`}
              >
                <div className="testimonial-card">
                  <div className="testimonial-stars">★★★★★</div>
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <span className="testimonial-avatar">{testimonial.avatar}</span>
                    <div>
                      <div className="testimonial-name">{testimonial.author}</div>
                      <div className="testimonial-role">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="light" id="pricing" ref={pricingRef}>
        <SectionContainer>
          <SectionHeader
            title="Simple, Transparent Pricing"
            subtitle="Choose the perfect plan for your team. Scale as you grow."
          />

          <Grid columns={3}>
            {[
              {
                name: 'Starter',
                price: '$29',
                period: '/month',
                desc: 'Perfect for individuals',
                features: ['5 Projects', 'Basic AI Features', 'Community Support', '5GB Storage'],
                cta: 'Start Free Trial',
                popular: false,
              },
              {
                name: 'Pro',
                price: '$79',
                period: '/month',
                desc: 'For growing teams',
                features: [
                  'Unlimited Projects',
                  'Advanced AI Features',
                  'Priority Support',
                  '500GB Storage',
                  'Team Collaboration',
                ],
                cta: 'Start Free Trial',
                popular: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'pricing',
                desc: 'For large organizations',
                features: [
                  'Everything in Pro',
                  'Custom Integrations',
                  'Dedicated Support',
                  'Unlimited Storage',
                  'SSO & Advanced Security',
                ],
                cta: 'Contact Sales',
                popular: false,
              },
            ].map((plan, idx) => (
              <Card
                key={idx}
                variant={plan.popular ? 'gradient' : 'default'}
                padding="lg"
                className={`pricing-card ${plan.popular ? 'popular' : ''} ${pricingVisible ? 'animate-fade-up' : ''} delay-${idx + 50}`}
              >
                <div className="pricing-content">
                  {plan.popular && <span className="badge-popular">Most Popular</span>}
                  <h3 className="pricing-name">{plan.name}</h3>
                  <p className="pricing-desc">{plan.desc}</p>
                  <div className="pricing-price">
                    <span className="price-amount">{plan.price}</span>
                    <span className="price-period">{plan.period}</span>
                  </div>
                  <Button fullWidth size="lg" variant={plan.popular ? 'secondary' : 'primary'}>
                    {plan.cta}
                  </Button>
                  <div className="pricing-features">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="feature-check">
                        ✓ {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section size="md" variant="gradient">
        <SectionContainer>
          <div className="cta-content">
            <h2 className="cta-title">Ready to Revolutionize Your Workflow?</h2>
            <p className="cta-subtitle">
              Join thousands of teams using AI-web to work smarter, faster, and better.
            </p>
            <ButtonGroup className="cta-buttons">
              <Button size="lg" variant="secondary">
                Start Your Free Trial
              </Button>
              <Button size="lg" variant="outline">
                Schedule Demo
              </Button>
            </ButtonGroup>
          </div>
        </SectionContainer>
      </Section>

      <Footer />
    </div>
  );
};
