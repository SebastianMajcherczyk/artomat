import React from "react";
import "./Footer.css";
import EmailLink from "./EmailLink";
import PhoneLink from "./PhoneLink";
import WhatsAppLink from "./WhatsAppLink";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailIcon from "@mui/icons-material/Email";
import PlaceIcon from "@mui/icons-material/Place";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import TikTokIcon from "./TikTokIcon";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { Link as RouterLink } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-2">
        <RouterLink
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Przejdź na stronę główną"
        >
          <img src="/mascot.png" alt="logo" className="mascot" height="170px" />
        </RouterLink>

        {/* Social media section */}
        <div className="social-media">
          <a
            href="https://www.facebook.com/profile.php?id=61556020384377"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
            data-tooltip-id="fb-tooltip"
            aria-label="facebook-link"
            title="Facebook"
          >
            <FacebookOutlinedIcon />
          </a>
          <a
            href="https://www.instagram.com/loftprint_pl/"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
            data-tooltip-id="ig-tooltip"
            aria-label="IG link"
            title="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://www.tiktok.com/@loftprint.pl"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
            data-tooltip-id="tiktok-tooltip"
            aria-label="TikTok link"
            title="TikTok"
          >
            <TikTokIcon />
          </a>
          <WhatsAppLink />
          <Tooltip
            id="fb-tooltip"
            place="top"
            variant="info"
            content="Facebook"
            delayHide={100}
            style={{ backgroundColor: "#8b003d" }}
          />
          <Tooltip
            id="ig-tooltip"
            place="top"
            variant="info"
            content="Instagram"
            delayHide={100}
            style={{ backgroundColor: "#8b003d" }}
          />
          <Tooltip
            id="tiktok-tooltip"
            place="top"
            variant="info"
            content="TikTok"
            delayHide={100}
            style={{ backgroundColor: "#8b003d" }}
          />
        </div>

        {/* Contact section */}
        <div className="contact">
          <p>Kontakt:</p>
          <div className="phone">
            <LocalPhoneIcon />
            <p>telefon:</p>
            <PhoneLink />
          </div>
          <div className="email">
            <EmailIcon />
            <p>mail:</p>
            <EmailLink />
          </div>
          <div className="address">
            <PlaceIcon />
            <p>Adres: </p>
            <p>ul. Darwina 62F</p>
            <p>31-764 Kraków</p>
          </div>
        </div>
      </div>

      <div className="footer-legal">
        <RouterLink to="/polityka-prywatnosci">Polityka prywatności</RouterLink>
        {/* Klasa "cky-banner-element" to oficjalny hak CookieYes - ich
            skrypt (cdn-cookieyes.com, wczytany w index.html) sam podpina
            pod każdy element z tą klasą kliknięcie otwierające ponownie
            panel zgód, niezależnie gdzie na stronie się znajduje. */}
        <button type="button" className="cky-banner-element footer-cookie-btn">
          Zmień ustawienia cookies
        </button>
      </div>
    </footer>
  );
};
