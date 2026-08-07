import { Link } from "react-router-dom";
import LegalLayout, { LegalSection, LegalList } from "@/components/LegalLayout";

const CONTACT_EMAIL = "echoesofpoba@gmail.com";
const LAST_UPDATED = "8 August 2026";

const TermsAndConditions = () => (
  <LegalLayout
    eyebrow="Legal"
    title="Terms & Conditions"
    intro="These terms apply to your use of the Echoes of Poba website and to taking part in the activities we organise. Please read them before using the site or signing up to volunteer."
    lastUpdated={LAST_UPDATED}
  >
    <LegalSection title="1. Acceptance of these terms">
      <p>
        By browsing this website, submitting a form, or joining one of our activities, you agree to
        these terms. If you do not agree with them, please do not use the site.
      </p>
    </LegalSection>

    <LegalSection title="2. About us">
      <p>
        Echoes of Poba is a community-driven, volunteer-led environmental initiative working to clean
        and protect Poba Reserve Forest in Dhemaji district, Assam, India. This website exists to
        share our work and to invite people to take part in it.
      </p>
    </LegalSection>

    <LegalSection title="3. Using this website">
      <p>You may read, share, and link to this site freely. You agree not to:</p>
      <LegalList
        items={[
          "Use the site for any unlawful purpose, or in a way that could damage or disable it.",
          "Attempt to gain unauthorised access to any part of the site, its administration area, or its underlying systems.",
          "Submit false, misleading, or abusive information through our forms.",
          "Collect information about our volunteers from this site for marketing or any other purpose.",
        ]}
      />
    </LegalSection>

    <LegalSection title="4. Volunteering and events">
      <p>
        Signing up through this website registers your interest; it does not by itself confirm a
        place at any activity. We will contact you to confirm details, and we may need to change or
        cancel an activity because of weather, forest access conditions, or safety.
      </p>
      <p>
        Our work takes place outdoors, including in and around reserve forest, riverbanks, and
        trails. Participation carries inherent risks. By taking part you confirm that:
      </p>
      <LegalList
        items={[
          "You are joining voluntarily and are responsible for your own health, fitness, and belongings.",
          "You will follow the instructions of the organisers and any forest, wildlife, or local authority present.",
          "You will respect the forest and its wildlife, and will not remove, damage, or disturb anything within it.",
          "If you are under 18, you have the consent of a parent or guardian to take part.",
        ]}
      />
    </LegalSection>

    <LegalSection title="5. Photographs and media at our events">
      <p>
        We photograph and film our activities to document and share our work. By taking part you
        agree that we may use images in which you appear on this website, in reports, and on our
        social media. If you would prefer not to appear, tell an organiser at the event or email us
        afterwards and we will remove the image.
      </p>
    </LegalSection>

    <LegalSection title="6. Our content">
      <p>
        The text, photographs, logo, and design of this website belong to Echoes of Poba or are used
        with permission. You may share and quote our content for non-commercial purposes with clear
        credit to Echoes of Poba and a link back to this site. Commercial use, or reproducing our
        photographs or branding without written permission, is not permitted.
      </p>
    </LegalSection>

    <LegalSection title="7. What you send us">
      <p>
        When you send us a message, photograph, or other material, you confirm it is yours to share
        and that it does not infringe anyone else’s rights. You give us permission to use it in
        connection with our work, and you may ask us to stop using it at any time.
      </p>
    </LegalSection>

    <LegalSection title="8. Donations and support">
      <p>
        We do not collect payments through this website. Any offer of support or donation is arranged
        directly with us by email, and we will confirm the details with you before anything is
        transferred. Treat any request for money that appears to come from us through another channel
        with caution, and check with us first at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-forest-deep font-medium hover:underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </LegalSection>

    <LegalSection title="9. Links to other sites">
      <p>
        This site links to other websites and social media platforms that we do not control. We are
        not responsible for their content or their handling of your information.
      </p>
    </LegalSection>

    <LegalSection title="10. Accuracy and availability">
      <p>
        We work to keep the information on this site accurate and up to date, but we provide it “as
        is” and without warranty. Statistics, event dates, and project details may change. We do not
        guarantee that the site will always be available or free of errors.
      </p>
    </LegalSection>

    <LegalSection title="11. Limitation of liability">
      <p>
        To the extent permitted by law, Echoes of Poba and its volunteers are not liable for any
        indirect or consequential loss arising from your use of this website or from information
        found on it. Nothing in these terms limits any liability that cannot lawfully be limited.
      </p>
    </LegalSection>

    <LegalSection title="12. Privacy">
      <p>
        Our{" "}
        <Link to="/privacy-policy" className="text-forest-deep font-medium hover:underline">
          Privacy Policy
        </Link>{" "}
        explains what information we collect and how we use it, and forms part of these terms.
      </p>
    </LegalSection>

    <LegalSection title="13. Governing law">
      <p>
        These terms are governed by the laws of India, and any dispute relating to them will be
        subject to the jurisdiction of the courts of Assam.
      </p>
    </LegalSection>

    <LegalSection title="14. Changes to these terms">
      <p>
        We may update these terms from time to time. The date at the top of this page shows when they
        were last revised, and the current version is the one published here.
      </p>
    </LegalSection>

    <LegalSection title="15. Contact us">
      <p>
        For any question about these terms, write to us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-forest-deep font-medium hover:underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </LegalSection>
  </LegalLayout>
);

export default TermsAndConditions;
