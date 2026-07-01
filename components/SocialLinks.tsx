import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import styles from "./SocialLinks.module.css";

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className }: SocialLinksProps) {
  const links = [
    {
      href: profile.social.linkedin,
      label: "LinkedIn",
      icon: LinkedInIcon,
    },
    {
      href: profile.social.github,
      label: "GitHub",
      icon: GitHubIcon,
    },
    {
      href: `mailto:${profile.email}`,
      label: "Email",
      icon: MailIcon,
    },
  ];

  return (
    <div className={`${styles.links} ${className ?? ""}`}>
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          aria-label={label}
          className={styles.link}
        >
          <Icon size={22} />
        </a>
      ))}
    </div>
  );
}
