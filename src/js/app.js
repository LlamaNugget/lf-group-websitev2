import { SITE_CONTENT } from "../data/siteContent.js";
import {
  renderNavigation,
  renderHero,
  renderGroupOverview,
  renderHoldingStructure,
  renderCompanies,
  renderServicesSection,
  renderServiceCards,
  renderGovernance,
  renderFaq,
  renderContact,
  renderFooter
} from "./renderers.js";
import { initInteractions } from "./interactions.js";

function mountApp() {
  document.title = SITE_CONTENT.meta.siteTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", SITE_CONTENT.meta.siteDescription);
  }

  renderNavigation(SITE_CONTENT);
  renderHero(SITE_CONTENT);
  renderGroupOverview(SITE_CONTENT);
  renderHoldingStructure(SITE_CONTENT, SITE_CONTENT.holdingStructure.parent.id);
  renderCompanies(SITE_CONTENT);
  renderServicesSection(SITE_CONTENT);
  renderServiceCards(SITE_CONTENT);
  renderGovernance(SITE_CONTENT);
  renderFaq(SITE_CONTENT);
  renderContact(SITE_CONTENT);
  renderFooter(SITE_CONTENT);

  initInteractions(SITE_CONTENT);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountApp);
} else {
  mountApp();
}
