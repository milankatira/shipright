import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms and conditions | Shipright" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms and conditions">
      <h2>1. Terms</h2>
      <p>
          By accessing our website and using our services, you agree to be bound by these terms and conditions, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
      </p>

      <h2>2. Use License</h2>
      <p>
          Permission is granted to temporarily access the materials (information or software) on Shipright's website for personal, non-commercial transitory viewing only.
      </p>

      <h2>3. Disclaimer</h2>
      <p>
          The materials on Shipright's website are provided on an 'as is' basis. Shipright makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
      </p>

      <h2>4. Limitations</h2>
      <p>
          In no event shall Shipright or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Shipright's website.
      </p>

      <h2>5. Account Terms</h2>
      <p>
          You must be 13 years or older to use this Service. You must provide your legal full name, a valid email address, and any other information requested in order to complete the signup process.
      </p>
    </LegalPage>
  );
}
