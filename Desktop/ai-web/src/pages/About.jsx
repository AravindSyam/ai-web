import './About.css';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Section, SectionContainer, SectionHeader, Grid } from '../components/Section';

export const About = () => {
  return (
    <div className="page">
      <Header />

      <Section size="lg" variant="gradient">
        <SectionContainer>
          <div className="about-hero">
            <h1 className="about-title">Our Story</h1>
            <p className="about-subtitle">
              Building the future of AI-powered productivity, one team at a time.
            </p>
          </div>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="default">
        <SectionContainer>
          <div className="story-grid">
            <div className="story-text">
              <h2>Reimagining Productivity</h2>
              <p>
                Founded in 2020, AI-web emerged from a simple frustration: teams were spending
                more time managing their work than actually doing it. Our founders realized that
                artificial intelligence could be the missing piece—not to replace human creativity,
                but to amplify it.
              </p>
              <p>
                Today, AI-web powers over 500,000 users across 150+ countries, helping teams save
                thousands of hours every month. We're not just building software; we're building a
                movement toward smarter, more human-centered work.
              </p>
              <p>
                Our mission is simple: empower every team to achieve more by working smarter. We
                believe that when humans and AI collaborate effectively, there's no limit to what
                we can accomplish.
              </p>
            </div>

            <div className="story-visual">
              <div className="visual-placeholder">
                <div className="visual-content">
                  <div className="timeline-marker">2020</div>
                  <div className="timeline-marker">2021</div>
                  <div className="timeline-marker">2023</div>
                  <div className="timeline-marker">2024</div>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="light">
        <SectionContainer>
          <SectionHeader title="Our Journey" subtitle="Key milestones in our growth story" />

          <div className="milestones-timeline">
            {[
              {
                year: '2020',
                title: 'Founded',
                desc: 'AI-web is launched with a vision to transform productivity.',
                icon: '🚀',
              },
              {
                year: '2021',
                title: 'Series A Funding',
                desc: 'Raised $12M to accelerate product development and expand our team.',
                icon: '💰',
              },
              {
                year: '2022',
                title: '100K Users',
                desc: 'Reached 100,000 active users across 50+ countries.',
                icon: '📈',
              },
              {
                year: '2023',
                title: 'Enterprise Launch',
                desc: 'Launched enterprise features and achieved ISO 27001 certification.',
                icon: '🏢',
              },
              {
                year: '2024',
                title: 'Global Leader',
                desc: 'Now trusted by 500K+ users and leading brands worldwide.',
                icon: '🌍',
              },
            ].map((milestone, idx) => (
              <div key={idx} className="milestone-item">
                <div className="milestone-dot"></div>
                <div className="milestone-content">
                  <div className="milestone-year">{milestone.year}</div>
                  <div className="milestone-icon">{milestone.icon}</div>
                  <h4 className="milestone-title">{milestone.title}</h4>
                  <p className="milestone-desc">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="default">
        <SectionContainer>
          <SectionHeader
            title="Leadership"
            subtitle="Meet the visionaries behind AI-web"
          />

          <Grid columns={3}>
            {[
              {
                name: 'Alex Morgan',
                role: 'CEO & Co-founder',
                bio: 'Former AI researcher at leading tech company with 15+ years of experience.',
                avatar: '👨‍💼',
              },
              {
                name: 'Priya Patel',
                role: 'CTO & Co-founder',
                bio: 'Full-stack engineer passionate about building scalable AI systems.',
                avatar: '👩‍💻',
              },
              {
                name: 'James Lee',
                role: 'VP Product',
                bio: 'Product visionary who has led teams at multiple unicorn startups.',
                avatar: '👨‍🔬',
              },
              {
                name: 'Sofia Rodriguez',
                role: 'VP Design',
                bio: 'Design leader focused on creating beautiful, accessible experiences.',
                avatar: '👩‍🎨',
              },
              {
                name: 'David Kim',
                role: 'CFO',
                bio: 'Finance expert with track record of building sustainable businesses.',
                avatar: '👨‍📊',
              },
              {
                name: 'Emma Thompson',
                role: 'VP Engineering',
                bio: 'Engineering leader committed to code quality and team excellence.',
                avatar: '👩‍💼',
              },
            ].map((leader, idx) => (
              <Card key={idx} variant="default" padding="lg">
                <div className="leader-card">
                  <div className="leader-avatar">{leader.avatar}</div>
                  <h4 className="leader-name">{leader.name}</h4>
                  <div className="leader-role">{leader.role}</div>
                  <p className="leader-bio">{leader.bio}</p>
                  <div className="leader-socials">
                    <a href="#" aria-label="LinkedIn">
                      in
                    </a>
                    <a href="#" aria-label="Twitter">
                      𝕏
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section size="lg" variant="featured">
        <SectionContainer>
          <SectionHeader
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />

          <Grid columns={3}>
            {[
              {
                icon: '💡',
                title: 'Innovation First',
                desc: 'We constantly push the boundaries of what AI can do to enhance human work.',
              },
              {
                icon: '👥',
                title: 'Human-Centered',
                desc: 'Technology should serve humans, not the other way around.',
              },
              {
                icon: '🔓',
                title: 'Transparency',
                desc: 'We believe in being open about our capabilities, limitations, and practices.',
              },
              {
                icon: '🛡️',
                title: 'Trust & Security',
                desc: 'Your data and privacy are paramount. Security is never compromised.',
              },
              {
                icon: '🌱',
                title: 'Sustainability',
                desc: "We're committed to building responsibly with environmental consciousness.",
              },
              {
                icon: '🤝',
                title: 'Collaboration',
                desc: 'We grow together with our customers, partners, and the wider community.',
              },
            ].map((value, idx) => (
              <Card key={idx} variant="default" padding="lg">
                <div className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-desc">{value.desc}</p>
                </div>
              </Card>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section size="md" variant="gradient">
        <SectionContainer>
          <div className="careers-cta">
            <h2>Join Our Mission</h2>
            <p>We're hiring talented individuals passionate about building the future of AI.</p>
            <Button size="lg" variant="secondary">
              View Open Positions
            </Button>
          </div>
        </SectionContainer>
      </Section>

      <Section size="md" variant="light">
        <SectionContainer>
          <div className="about-stats">
            {[
              { stat: '150+', label: 'Countries' },
              { stat: '500K+', label: 'Users' },
              { stat: '50+', label: 'Team Members' },
              { stat: '$30M+', label: 'Funding Raised' },
            ].map((item, idx) => (
              <div key={idx} className="about-stat">
                <div className="about-stat-number">{item.stat}</div>
                <div className="about-stat-label">{item.label}</div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </Section>

      <Footer />
    </div>
  );
};
