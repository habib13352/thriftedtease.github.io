---
published: false
---
# 02 · Through the door, out to a gig

[Review index](README.md) · Proposed direction for the next design pass

## What makes the first two screens work

The red door is open. The figure is facing away. The viewer gets to decide whether to follow. Inside, the black and cream tunnel turns up on the television and across the ceiling. Even the rectangular black labels make sense here because they name things you can touch. The room gives the album art a second life.

Carry that relationship forward. **Choose one thing the visitor recognizes and one thing they could only learn here.** Keep the black header, cream type, bold italic titles and red action accents. Let the shape of the material decide the rest. A portrait can fill the width. A date needs a compact line. An address should be easy to select. Leave space for a few very ordinary things.

| Starting point | Payoff | What can stay still |
| --- | --- | --- |
| Door | The view back outside from Stream | Header and direct links |
| TV or turntable | A named performance or a playable record | Player controls and exits |
| Mirror | A face from the archive | Photo, caption and credit |
| Shoes | Where to go next, or a poster from a past gig | Dates, price, access and tickets |
| Briefcase from the room | A real shirt laid out for inspection | Product details and checkout |
| Figure with a case | A way to book the people behind the record | Both email addresses |

The last two are visual connections proposed for Merch and Contact. Neither is currently an object link from Stream. Leave the room at four choices for the first pass. Keep direct header access to every page. Add a quiet “Back to the room” link to secondary pages where useful, targeting `stream.html#room`. Test a cold arrival from a shared link as carefully as the trip from Home.

## Home · Protect the approach

Keep the landscape, separate portrait crop, figure, optical tunnel, scroll control and immediate link. The phone composition already puts the viewer almost at the figure's shoulder. Avoid adding a second introduction, loading curtain or mandatory sound.

Try a copy-only comparison. Keep “Scroll to enter” as instruction and change “Click to enter” to “Enter the room” so it also makes sense on a phone. Try removing the repeated “the Thrifted Tease universe” from both corners. Check whether people know which prompt is tappable. Preserve the existing version until that comparison helps.

Test a complete scroll, a reversal halfway, Back from Stream, a missing image and reduced motion. In a static scene, downward input can still route through [door-hero.js](../js/door-hero.js). Check that reading, using the menu and returning to Home don't trigger a surprise departure.

## Stream · Finish the instruments

Keep the TV for Watch, stereo for Listen, mirror for Media and shoes for Shows. Retain direct hashes and the separate Watch and Listen exits. On desktop, make keyboard focus as revealing as hover. On a phone, visitors should succeed on the first tap without first learning a hover effect.

The next art pass should start with the actual objects. Photograph a scuffed pair of stage shoes and a record sleeve under light from the same side as the room lamp. Compare them at rendered size with the current cutouts. Match the floor angle, contact shadow and paper grain before judging. If the shoe silhouette disappears at roughly 53 px wide on a phone, use a more readable crop or keep the current art. Never shrink the hit area to the outline.

Test the portrait label over the door with a newcomer. Ask where they would tap for a gig. If they miss, move the shoes and label together onto a quieter patch of floor. Keep the stereo target clear. Let the selected performance title and the album cover provide the detail once inside. Stop previews when focus leaves and check for audio continuing after exit.

## Media · Make the mirror pay off

**First design experiment.** Use [the current Cameron House lead](../images/optimized/media/cameron-house/01-card.jpg) and its existing full image. Compare the current intro with this sequence at 390 px.

1. Under the header, put “Photos & Films” and the Galleries control on a compact line or two.
2. Show the Cameron House lead immediately. Try a narrow curved glint at the edge of the frame, echoing the mirror. Leave the face uncropped by the effect. Compare with the plain photograph.
3. Put “Spencer at Cameron House” and a confirmed credit below. Allow one short band recollection if available.
4. Continue the existing group and the other six sections. Use the original first thumbnail as the lead so Next doesn't show the same image twice.

On desktop let the lead take roughly two thirds, with venue, note and jump list beside it. On mobile retain a reachable gallery jump without covering viewer controls. Keep `#cameron-house`, `#painted-lady`, `#the-handlebar`, `#the-pilot`, `#band-pics`, `#thrifted-beach` and `#recording-bts`. The existing viewer uses image alt text for captions. Store anecdotes and credits separately so descriptions remain useful. If the image fails, the venue, caption and original link should still work.

**Decision test** — Can someone identify the band member or venue before scrolling, jump straight to Recording, and close a photo back at the right spot? Drop the glint if it obscures the answer or looks clickable.

## Shows · Let the poster do the talking

The shoes are already the invitation. Carry a small shoe print or the actual ticket edge into the date line only if it helps tie the views together. Retire the floating clock in the first comparison. The existing [Spring Cleaning poster](../images/optimized/shows/spring-cleaning-handlebar-poster.jpg) has more to say.

**Today’s empty state** — Show “No dates posted right now” once, then updates and booking. Bring a clearly labelled Past Shows section into view quickly. Try newest first, with The Rose Patio Series in July above the June, May and April dates. Give Spring Cleaning its poster beside its own row. Link “Photos from The Handlebar” to `media.html#the-handlebar`. Only claim the photos depict April 10 if someone confirms the event.

**Next confirmed show** — Lead with date, city and venue, followed by doors, set time if known, ages, price and the verified ticket or venue link. Put poster alongside on desktop and below details on mobile. Keep essential text outside the poster. For a cancellation, replace the purchase action with a visible status and official update. Move completed dates into the archive and remove stale sales actions.

## Merch · Open the case once

Shoes currently signal Shows in the room and decorate Merch on arrival. Reserve them for Shows. For Merch, photograph an actual shirt inside an open case against the same warm floor colour. Use that shot once. Let visitors inspect a straight-on front, back and print detail without digging through a metaphor.

While inventory is unavailable, lead with status and a direct enquiry. Remove “Shop the shirts” and the second checkout promise in the proposed draft. Once ready, show the approved name, price and currency, sizes, fit, fulfillment and a clearly labelled Square link. Say where size selection happens. Keep unavailable variants out of the purchase path. No animated latch between a fan and checkout.

## Contact · Hand over a booking card

Open with “Book Thrifted Tease”, booking email and general email, both selectable and linked. Put Toronto and an approved one-line description beside them. A cropped figure at the edge can echo Home. On a phone put the addresses first, followed by social links with readable names and the album lower down. External icon or player failure should leave a usable card.

Preserve `contact.html#contact` and `contact.html#listen` while moving the sections. Old Home hashes currently route here via JavaScript. Keep the existing player until its compatibility path and the [door checks](../scripts/verify-door.py) are deliberately revised. A booker should reach an address from the main menu without scrolling past music.
