# Giftlist: Product Spec

*Status: draft, to be refined phase by phase.*

## Summary

Giftlist is a family wishlist app. People add things they'd like, share their lists with family through invite links, and relatives claim items so nobody buys the same gift twice. The person who made the list never learns what's been claimed, so gifts stay a surprise. Expensive items can be split between several relatives as group gifts.

## Roles

| Role | Who | Can |
| --- | --- | --- |
| **Owner** | The person who made a list | Create and edit their lists and items. **Cannot see any claim or pledge information on their own lists.** |
| **Member** | Someone in a family group the list is shared with | View the list, claim items, join group gifts, see claims by other members |
| **Group admin** | The person who created a family group | Everything a member can do, plus create and revoke invite links and remove members |
| **Visitor** | Anyone not signed in or not in the group | Nothing, apart from the sign-in or sign-up page reached via an invite link |

A person is usually the owner of their own lists and a member for everyone else's.

## User stories

### Accounts
- As a new user, I can sign up with email and password so that I have my own lists.
- As a user, I can sign in and out, and stay signed in on my phone.

### Lists & items
- As an owner, I can create several lists (e.g. "Birthday 2027", "Christmas") with an optional occasion date.
- As an owner, I can **paste a product link** and have the title, image and price filled in automatically, then adjust anything before saving.
- As an owner, I can add an item by hand when there's no link (e.g. "Concert tickets").
- As an owner, I can set priority ("really want"), quantity, and add notes (size, color).
- As an owner, I can edit, reorder and delete items.

### Family sharing
- As a user, I can create a family group and get an **invite link** to send in a group chat.
- As an invited relative, I can open the link, sign up or sign in, and join the group in a few taps.
- As an owner, I can choose which groups each list is shared with.
- As a group admin, I can revoke an invite link and remove members.

### Claiming
- As a member, I can mark an item **"I'll get this"** so others know it's taken.
- As a member, I can update my claim to **"Bought"**, or release it if I change my mind.
- As a member, I can see which items are already claimed (and by whom) so I don't duplicate.
- As an owner, **I never see** whether my items are claimed, so I'm still surprised.

### Group gifts
- As a member, I can start a **group gift** on an expensive item.
- As a member, I can pledge an amount toward a group gift and see progress (pledged vs. price).
- As a member, I can see who has pledged so we can settle up (payments themselves happen outside the app).

## Screens

1. **Landing / sign in / sign up**
2. **My lists**: the owner's lists, plus a "Create list" button
3. **List (owner view)**: items with image, title, price and priority; an add-item bar with "Paste a link"; **no claim indicators at all**
4. **Add / edit item**: link field with auto-fill preview, then editable fields
5. **Family**: groups I belong to, members, and lists shared with me
6. **Invite**: create, copy and revoke invite links (admin only)
7. **Join via invite**: group name, who invited you, "Join" button (goes through sign-in if needed)
8. **List (member view)**: items with claim status ("Available", "Reserved by Ana", "Bought"), claim buttons, group gift progress
9. **My claims**: everything I've said I'll get, across all lists, to use as a shopping checklist
10. **Settings**: profile, theme (light/dark/system), sign out

## Claim privacy rule

> **The owner of a list must never be able to learn, through any channel, whether an item on their list has been claimed or pledged toward, or by whom.**

This is the core promise of the app. It is enforced on the **server**:

- Every query that returns items for a list checks whether the viewer is the owner. If they are, claim and pledge data is **left out of the query entirely**. It is not fetched and then hidden in the UI.
- All claim reads go through one function in `lib/claims.ts` that applies this filter. No other code reads the claims tables directly.
- Server actions and API routes for claiming reject requests from the list owner (an owner can't claim their own items).
- Responses for an owner must look the same whether or not items are claimed: no claim counts, no "last updated" timestamps changed by claims, no differences in sort order.
- Side channels are covered too: notifications, emails, activity feeds and "My claims" never show claim info about the viewer's own lists.
- If an owner deletes or edits an item that someone has claimed, the **claimer** is notified. The owner gets no hint.
- Automated tests check this at the server/API level, not just by looking at the rendered page (see Phase 4 and Phase 6).

**Edge case, decided later:** what happens when an owner is also a member of the group viewing someone *else's* list? That's normal: they see claims on other people's lists. The rule only covers lists they own. Shared or co-owned lists (e.g. a couple's wedding list) are out of scope for now; see below.

## Out of scope (for now)

- Handling payments or transferring money for group gifts (we only track pledges)
- Affiliate links or monetization
- Native mobile apps (responsive web only, maybe a PWA)
- Co-owned lists (e.g. joint wedding registries)
- Public lists shared with strangers (sharing is family groups only)
- Price tracking or price-drop alerts
- Browser extension for adding items
- Push or email notifications beyond the essentials (may come later)
- Multiple languages and currencies beyond storing a currency code per item
