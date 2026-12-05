import { describe, expect, it } from "vitest";
import { bookingHref, bookingReady, mailHref, site } from "@/lib/site";

describe("email links", () => {
  it("opens a message to the site's address with a default subject", () => {
    const url = new URL(mailHref());
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(site.email);
    expect(url.searchParams.get("subject")).toBe("A project for Logic & Loop");
  });

  it("encodes a custom subject so it arrives intact", () => {
    const subject = "Pricing for 5 & 10 users? 50% off #urgent";
    expect(new URL(mailHref(subject)).searchParams.get("subject")).toBe(subject);
    // Raw spaces, "&" or "#" in the subject would cut it short.
    expect(mailHref(subject).split("?subject=")[1]).not.toMatch(/[ &#?]/);
  });
});

describe("booking link", () => {
  it("sends visitors to the call request page until a real booking URL is set", () => {
    if (bookingReady) expect(bookingHref).toBe(site.bookingUrl);
    else expect(bookingHref).toBe("/book");
  });
});
