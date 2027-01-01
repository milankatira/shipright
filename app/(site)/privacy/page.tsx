import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy policy | Shipright" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <h2>1. Information We Collect</h2>
      <p>
          We collect information you provide directly to us when you create an account, use our services, or communicate with us. This may include:
      </p>
      <ul>
          <li>Name and email address</li>
          <li>Usage data and preferences</li>
          <li>Information about your team and projects</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>
          We use the information we collect to:
      </p>
      <ul>
          <li>Provide, maintain, and improve our services</li>
          <li>Send you technical notices and support messages</li>
          <li>Respond to your comments and questions</li>
          <li>Monitor and analyze trends and usage</li>
      </ul>

      <h2>3. Data Security</h2>
      <p>
          We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.
      </p>

      <h2>4. Cookies</h2>
      <p>
          We use cookies and similar technologies to collect information about your browsing activities over time and across different websites following your use of our services.
      </p>

      <h2>5. Contact Us</h2>
      <p>
          If you have any questions about this Privacy Policy, please contact us at support@shipright.co
      </p>
    </LegalPage>
  );
}
