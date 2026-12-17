(() => {
  const configUrl = "/assets/monthly-packages.json";
  const formatRand = (price) => `R${price.toLocaleString("en-US")}`;

  const makeElement = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const makeWhatsAppUrl = (number, message) =>
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  const packageMessage = (packageInfo) => {
    if (packageInfo.price === null) {
      return "Hi, I'm interested in the Business Custom monthly IT support package. I'd like to discuss my business's technical requirements and obtain a customised quotation.";
    }
    const userLabel = packageInfo.users === "1" ? "1 user" : `${packageInfo.users} users`;
    return `Hi, I'm interested in the ${packageInfo.name} monthly IT support package at ${formatRand(packageInfo.price)} per month, which includes ${packageInfo.monthlyRemoteHours} hours of remote support for ${userLabel}. Please provide more information about getting started.`;
  };

  const renderPackageCard = (packageInfo, whatsappNumber) => {
    const card = makeElement("article", "package-card");
    card.id = `package-${packageInfo.id}`;

    const heading = makeElement("div", "package-heading");
    const users = packageInfo.users === "1" ? "1 supported user" : `${packageInfo.users} supported users`;
    heading.append(
      makeElement("h3", "package-name", packageInfo.name),
      makeElement("p", "package-users", users),
    );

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
      makeElement("span", "", "Included monthly remote support"),
      makeElement("strong", "", packageInfo.monthlyRemoteHours === null
        ? "By agreement"
        : `${packageInfo.monthlyRemoteHours} hours per month`),
    );

    const enquiry = makeElement("a", "button package-enquiry");
    enquiry.href = makeWhatsAppUrl(whatsappNumber, packageMessage(packageInfo));
    enquiry.target = "_blank";
    enquiry.rel = "noopener noreferrer";
    enquiry.textContent = packageInfo.price === null ? "Request a Custom Quote" : "Enquire About This Package";
    enquiry.setAttribute("aria-label", `${enquiry.textContent}: ${packageInfo.name}`);

    card.append(heading, price, description, support, enquiry);
    return card;
  };

  const renderComparison = (packages) => {
    const tbody = document.getElementById("package-comparison-body");
    if (!tbody) return;
    packages.forEach((packageInfo) => {
      const row = document.createElement("tr");
      const packageCell = makeElement("th", "", packageInfo.name);
      packageCell.scope = "row";
      row.append(packageCell);

      const hours = packageInfo.monthlyRemoteHours === null
        ? "By agreement"
        : `${packageInfo.monthlyRemoteHours} hours`;
      const price = packageInfo.price === null ? "Custom quotation" : formatRand(packageInfo.price);
      [packageInfo.users, hours, price].forEach((value, index) => {
        const cell = makeElement("td", "", value);
        cell.dataset.label = ["Users", "Remote hours", "Monthly price"][index];
        row.append(cell);
      });
      tbody.append(row);
    });
    document.getElementById("package-comparison")?.setAttribute("aria-busy", "false");
  };

  const renderAllocation = (allocation) => {
    const list = document.getElementById("support-allocation-list");
    if (!list) return;
    const lines = [
      "Remote support hours are allocated monthly according to the selected package.",
      allocation.sharedByRegisteredUsers
        ? "Included hours are shared among the registered users within your business."
        : "Included hours are assigned to users as agreed during setup.",
      `Remote support time is recorded in ${allocation.timeTrackingIncrementMinutes}-minute increments.`,
      allocation.routineTroubleshootingAndMaintenanceCounts
        ? "Routine remote troubleshooting and maintenance count towards the monthly allocation."
        : "Routine remote troubleshooting and maintenance are included separately.",
      allocation.unusedHoursCarryOver
        ? "Unused support hours carry over to the next month."
        : "Unused support hours do not carry over to subsequent months.",
      allocation.appliesDuringNormalBusinessHours
        ? "Included support hours apply during normal business hours."
        : "Support hours apply at the times agreed for the package.",
      allocation.notifyBeforeAllocationExceeded
        ? "I will notify you before your monthly allocation is exceeded."
        : "I will advise you when the monthly allocation is reached.",
      allocation.approvalRequiredBeforeAdditionalWork
        ? "Additional charges and work must be approved before chargeable support continues."
        : "Additional support is arranged according to the agreed service terms.",
      `Additional remote support is charged at the published standard rate of ${formatRand(allocation.additionalRemoteRatePerHour)} per hour, billed in ${allocation.additionalRemoteBillingIncrementMinutes}-minute increments. I will confirm the charge with you before work commences.`,
      allocation.packageUpgradeAvailable
        ? "You may request an upgrade to a larger package as your support requirements increase."
        : "Package changes are assessed individually."
    ];
    lines.forEach((line) => list.append(makeElement("li", "", line)));
  };

  const renderTerms = (terms, allocation) => {
    const lines = [
      `Initial ${terms.initialPeriodMonths}-month subscription period.`,
      terms.continuesMonthToMonth ? "Month-to-month subscription thereafter." : "Subscription continuation is agreed separately.",
      terms.monthlyPaymentsInAdvance ? "Monthly subscriptions are payable in advance." : "Payment timing is agreed separately.",
      `Cancellation is subject to ${terms.cancellationNoticeDays} days' written notice${terms.subjectToApplicableLegislation ? " and applicable legislation" : ""}.`,
      terms.supportForRegisteredUsers ? "Support applies to registered business users." : "Supported users are agreed separately.",
      "Monthly remote support hours are allocated according to the selected package.",
      allocation.appliesDuringNormalBusinessHours ? "Included remote support hours apply during normal business hours." : "Support hours apply at agreed times.",
      allocation.unusedHoursCarryOver ? "Unused remote support hours carry over." : "Unused remote support hours do not carry over.",
      `Additional remote support hours are charged at the published standard rate of ${formatRand(allocation.additionalRemoteRatePerHour)} per hour, billed in ${allocation.additionalRemoteBillingIncrementMinutes}-minute increments.`,
      "Additional support hours and services require prior customer approval before work begins.",
      terms.assessmentBeforeActivation ? "Subscription activation is subject to an initial IT assessment." : "An initial IT assessment is optional.",
      terms.userCountChangesMayChangePackage ? "Changes to supported user numbers may require a package adjustment." : "Package changes are agreed individually.",
      terms.acceptanceSubjectToCapacity ? "Subscription acceptance is subject to available technician capacity." : "Subscription acceptance is confirmed after assessment."
    ];
    const list = document.getElementById("subscription-terms-list");
    if (list) lines.forEach((line) => list.append(makeElement("li", "", line)));
    const note = document.getElementById("terms-provisional-note");
    if (note) {
      note.hidden = !terms.provisionalUntilApprovedAndLegallyReviewed;
    }
  };

  const renderBusinessHours = (businessHours) => {
    const target = document.getElementById("business-hours-list");
    if (!target) return;
    businessHours.forEach((row) => {
      const line = makeElement("div", "hours-row");
      line.append(makeElement("dt", "", row.period), makeElement("dd", "", row.hours));
      target.append(line);
    });
  };

  const addStructuredData = (packages) => {
    const publicUrl = "https://www.compusoft.co.za/monthly-packages/";
    const offers = packages.map((packageInfo) => {
      const users = packageInfo.users === "1" ? "1 registered user" : `${packageInfo.users} registered users`;
      const remoteHours = packageInfo.monthlyRemoteHours === null
        ? "Remote support hours by agreement."
        : `Includes ${packageInfo.monthlyRemoteHours} remote support hours per month.`;
      const offer = {
        "@type": "Offer",
        name: packageInfo.name,
        description: `Monthly business IT support for ${users}. ${remoteHours}`,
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
        offer.description += " Custom quotation.";
      }
      return offer;
    });
    const pageDescription = document.querySelector('meta[name="description"]')?.content || "";
    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${publicUrl}#service`,
          name: "Monthly Business IT Support Packages",
          serviceType: "Business IT support",
          description: "Professional monthly remote IT support for businesses in Somerset West, Strand, Gordon's Bay and the Helderberg, with user-based pricing and allocated support hours.",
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
          description: pageDescription,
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
        config.packages.forEach((packageInfo) => grid.append(renderPackageCard(packageInfo, config.whatsappNumber)));
        grid.setAttribute("aria-busy", "false");
      }
      renderComparison(config.packages);
      renderAllocation(config.supportAllocation);
      renderTerms(config.terms, config.supportAllocation);
      renderBusinessHours(config.businessHours);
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
