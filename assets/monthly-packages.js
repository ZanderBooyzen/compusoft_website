(() => {
  const configUrl = "/assets/monthly-packages.json";
  const whatsappNumber = "27820593491";
  const formatRand = (price) => `R${price.toLocaleString("en-US")}`;
  const icons = {
    "solo-workstation": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="7" width="30" height="23" rx="3"/><path d="M15 38h10m-5-8v8m15-18 2.2 2.2L43 17.5"/><path d="M38 8.5 39.2 12l3.3 1.2-3.3 1.2L38 18l-1.2-3.6-3.3-1.2 3.3-1.2L38 8.5Z"/></svg>',
    "curious-cursor": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 14h12M4 21h10M9 28h8"/><circle cx="29" cy="19" r="9"/><path d="m35.5 25.5 7 7M26 19h6m-3-3v6"/><path d="m19 35 5-3 4 5 2-1-2-7"/></svg>',
    "buggy-chip": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="13" y="13" width="22" height="22" rx="4"/><path d="M19 5v8m10-8v8m-10 22v8m10-8v8M5 19h8m-8 10h8m22-10h8m-8 10h8"/><circle cx="24" cy="24" r="4"/><path d="m20 21-3-3m11 3 3-3m-11 9-3 3m11-3 3 3"/></svg>',
    "network-pings": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="5"/><circle cx="9" cy="10" r="3"/><circle cx="39" cy="10" r="3"/><circle cx="9" cy="38" r="3"/><circle cx="39" cy="38" r="3"/><path d="m13 13 7 7m15-7-7 7m-15 15 7-7m15 7-7-7"/><path d="M19 24h-5m20 0h-5m-5-5v-5m0 20v-5"/></svg>',
    "quiet-memory": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="7" y="13" width="34" height="22" rx="4"/><path d="M13 19h5v10h-5zm9 0h5v10h-5zm9 0h5v10h-5zM13 8v5m8-5v5m8-5v5m8-5v5M13 35v5m8-5v5m8-5v5m8-5v5"/><path d="m5 6 38 36"/></svg>',
    "mission-signal": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M27 7c6 2 11 7 13 13L26 34l-12-12L27 7Z"/><path d="m14 22-7 2 10 4m9 6-2 7-4-10"/><circle cx="29" cy="18" r="3"/><path d="M8 39c2-5 5-8 10-10"/><path d="M8 8h8m-4-4v8"/></svg>'
  };

  const makeElement = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const makeWhatsAppUrl = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const packageMessage = (packageInfo) => {
    if (packageInfo.price === null) {
      return `Hi, I'm interested in the ${packageInfo.name} package. I'd like to discuss my business's IT support requirements and obtain a customised quotation. Business size (number of users): [please add]. General IT support requirements: [please briefly describe].`;
    }
    const formattedPrice = formatRand(packageInfo.price);
    return `Hi, I'm interested in ${packageInfo.name} monthly business IT support package at ${formattedPrice} per month. Please provide more information about getting started.`;
  };

  const addIcon = (target, iconName) => {
    const icon = document.createElement("span");
    icon.className = "package-icon";
    icon.innerHTML = icons[iconName] || icons["solo-workstation"];
    target.append(icon);
  };

  const renderPackageCard = (packageInfo) => {
    const card = makeElement("article", "package-card");
    card.id = `package-${packageInfo.id}`;

    const heading = makeElement("div", "package-heading");
    addIcon(heading, packageInfo.icon);
    const titleBlock = makeElement("div", "package-title-block");
    titleBlock.append(
      makeElement("h3", "package-name", packageInfo.name),
      makeElement("p", "package-users", packageInfo.users),
    );
    heading.append(titleBlock);

    const price = makeElement("p", "package-price");
    if (packageInfo.price === null) {
      price.append(makeElement("strong", "", "Custom quotation"));
    } else {
      price.append(
        makeElement("strong", "", formatRand(packageInfo.price)),
        makeElement("span", "", "/ month"),
      );
    }

    const description = makeElement("p", "package-description", packageInfo.description);
    const support = makeElement("p", "package-support");
    support.append(
      makeElement("span", "", "Remote support hours"),
      makeElement("strong", "", packageInfo.supportHours),
    );

    const enquiry = makeElement("a", "button package-enquiry");
    enquiry.href = makeWhatsAppUrl(packageMessage(packageInfo));
    enquiry.target = "_blank";
    enquiry.rel = "noopener noreferrer";
    enquiry.textContent = packageInfo.price === null ? "Request a Custom Quote" : "Enquire About This Package";
    enquiry.setAttribute("aria-label", `${enquiry.textContent}: ${packageInfo.name}`);

    card.append(heading, price, description, support, enquiry);
    return card;
  };

  const renderTerms = (terms) => {
    const lines = [
      `Initial ${terms.initialPeriodMonths}-month subscription period.`,
      terms.continuesMonthToMonth ? "Month-to-month subscription thereafter." : "Subscription continuation is agreed separately.",
      terms.monthlyPaymentsInAdvance ? "Monthly payments are made in advance." : "Payment timing is agreed separately.",
      `Cancellation requires ${terms.cancellationNoticeDays} days' written notice${terms.subjectToApplicableLegislation ? " and remains subject to applicable legislation" : ""}.`,
      terms.supportForRegisteredUsers ? "Routine remote support is for registered business users during normal business hours." : "Support user scope is agreed separately.",
      "Additional services are quoted separately and require approval before work begins.",
      terms.assessmentBeforeActivation ? "Subscription activation is subject to an initial IT assessment." : "An initial IT assessment is optional.",
      terms.userCountChangesMayChangePackage ? "Changes to supported user numbers may require a different package." : "Package changes are agreed individually."
    ];
    const list = document.getElementById("subscription-terms-list");
    if (!list) return;
    lines.forEach((line) => list.append(makeElement("li", "", line)));
  };

  const renderHours = (businessHours, rates) => {
    const hoursTarget = document.getElementById("business-hours-list");
    const ratesTarget = document.getElementById("after-hours-rates");
    businessHours.forEach((row) => {
      const line = makeElement("div", "hours-row");
      line.append(makeElement("dt", "", row.period), makeElement("dd", "", row.hours));
      hoursTarget?.append(line);
    });
    rates.forEach((row) => {
      const line = makeElement("div", "rate-row");
      line.append(makeElement("dt", "", row.period), makeElement("dd", "", row.rate));
      ratesTarget?.append(line);
    });
  };

  const addStructuredData = (packages) => {
    const publicUrl = "https://www.compusoft.co.za/monthly-packages/";
    const offers = packages.map((packageInfo) => {
      const offer = {
        "@type": "Offer",
        name: packageInfo.name,
        description: `Monthly business IT support for ${packageInfo.users}. Routine remote support for registered business users during normal business hours.`,
        url: `${publicUrl}#package-${packageInfo.id}`
      };
      if (packageInfo.price !== null) {
        offer.priceSpecification = {
          "@type": "UnitPriceSpecification",
          price: String(packageInfo.price),
          priceCurrency: "ZAR",
          unitText: "month"
        };
      } else {
        offer.description += " Custom quotation; remote support hours are by agreement.";
      }
      return offer;
    });
    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${publicUrl}#service`,
          name: "Monthly Business IT Support Packages",
          serviceType: "Business IT support",
          description: "Professional monthly remote IT support for businesses in Somerset West, Strand, Gordon's Bay and the Helderberg, with user-based pricing and predictable monthly costs.",
          provider: {
            "@type": "ComputerRepair",
            name: "CompuSoft Computer Support",
            url: "https://www.compusoft.co.za/",
            telephone: "+27820593491",
            email: "mail@compusoft.co.za",
            areaServed: ["Somerset West", "Strand", "Gordon's Bay", "Helderberg"]
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Monthly Business IT Support Packages",
            itemListElement: offers
          }
        },
        {
          "@type": "WebPage",
          "@id": `${publicUrl}#webpage`,
          url: publicUrl,
          name: "Monthly Business IT Support Packages | CompuSoft Somerset West",
          description: "Affordable monthly business IT support in Somerset West, Strand and Gordon's Bay. Unlimited remote IT assistance with predictable monthly pricing from R699.",
          inLanguage: "en-ZA",
          mainEntity: { "@id": `${publicUrl}#service` }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.compusoft.co.za/" },
            { "@type": "ListItem", position: 2, name: "Monthly Packages", item: publicUrl }
          ]
        }
      ]
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(structuredData);
    document.head.append(script);
  };

  fetch(configUrl)
    .then((response) => {
      if (!response.ok) throw new Error("Package information could not be loaded.");
      return response.json();
    })
    .then((config) => {
      const grid = document.getElementById("package-grid");
      if (grid) {
        config.packages.forEach((packageInfo) => grid.append(renderPackageCard(packageInfo)));
        grid.setAttribute("aria-busy", "false");
      }
      renderTerms(config.terms);
      renderHours(config.businessHours, config.afterHoursRates);
      addStructuredData(config.packages);
    })
    .catch(() => {
      const grid = document.getElementById("package-grid");
      if (grid) {
        grid.setAttribute("aria-busy", "false");
        grid.append(makeElement("p", "package-load-error", "Package details could not be loaded. Please contact CompuSoft for current options."));
      }
    });

  const menuToggle = document.getElementById("menu-toggle");
  const mainNavigation = document.getElementById("main-navigation");
  const compactNavigation = window.matchMedia("(max-width: 1260px)");
  const setNavigationMode = () => {
    if (!menuToggle || !mainNavigation) return;
    if (compactNavigation.matches) {
      mainNavigation.hidden = menuToggle.getAttribute("aria-expanded") !== "true";
    } else {
      mainNavigation.hidden = false;
      menuToggle.setAttribute("aria-expanded", "false");
    }
  };
  if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.textContent = expanded ? "Menu" : "Close menu";
      setNavigationMode();
    });
    mainNavigation.addEventListener("click", (event) => {
      if (event.target.closest("a") && compactNavigation.matches) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
        setNavigationMode();
      }
    });
    compactNavigation.addEventListener("change", setNavigationMode);
    setNavigationMode();
  }
})();
