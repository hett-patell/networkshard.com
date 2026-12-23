import KeyReveal from './bits/KeyReveal';

export default function ContactEmail({ email }) {
  return <KeyReveal value={email} label="email" mode="toggle" prefix={5} suffix={4}
    showIcon={false} width={322} radius={12} background="var(--secondary)"
    color="var(--foreground)" accent="var(--primary)" />;
}
