import type { DescriptionBlock } from '@/lib/portfolio'

export interface PolicySection {
  title: string
  blocks: DescriptionBlock[]
}

const p = (text: string): DescriptionBlock => ({ t: 'p', text })
const ul = (...items: string[]): DescriptionBlock => ({ t: 'ul', items })

const ADS_NOTE =
  'Ads are served through Google AdMob. How AdMob uses your device’s advertising identifier, and how to reset or limit it, is described in Section 5 of the general VAIIYA privacy policy.'

/** Title-specific privacy policy sections, keyed by title id. */
export const privacySections: Record<string, PolicySection[]> = {
  peekhole: [
    {
      title: 'What is public',
      blocks: [
        p('PEEKHOLE is a dating app built on Nostr, an open network of independent servers called relays. To let other people find you, your dating profile is published there. Anyone can read it, also outside PEEKHOLE.'),
        ul(
          'Your name, bio and photos',
          'Your age, your gender, who you are interested in and what you are looking for. Together these can reveal your sexual orientation',
          'Your hashtags, and your city if you fill it in',
          'A rounded area where you are, if you share your location. The finest area is about 5 km wide, and you can make it wider in the app',
        ),
        p('Do not put anything in your profile that you do not want to be public.'),
      ],
    },
    {
      title: 'Likes, matches and messages',
      blocks: [
        p('Likes are encrypted. Relays pass them on but cannot see who liked whom; only the person you like can read your like.'),
        p('The content of your messages is encrypted between you and your match. Which accounts exchange messages, and when, is visible on the network.'),
        p('Reports you send are published on the network as a report about that account. The list of accounts you block is stored with your account on the network.'),
      ],
    },
    {
      title: 'Your account',
      blocks: [
        p('We do not ask for your email address or phone number. Your account is a private key that is stored on your device. We never receive it. If you lose it, nobody can recover your account.'),
        p('Your discovery filters, the profiles you passed and your confirmation that you are 18 or older are stored on your device.'),
      ],
    },
    {
      title: 'Location',
      blocks: [
        p('Location is optional and approximate. The app asks for it only when you tap the button to use it, not in the background. Your exact position never leaves your phone.'),
        p('To show or find a city name, the app sends the text you type, or the centre of your rounded area, to Photon (photon.komoot.io), a search service based on OpenStreetMap.'),
      ],
    },
    {
      title: 'Photos and camera',
      blocks: [
        p('The app only sees the photos you pick or take. Location data and other camera metadata are removed before upload.'),
        p('Photos are checked for nudity on your own device, both yours and those of others. They are not sent anywhere for this check.'),
        ul('Camera: to take photos for your profile', 'Microphone: only if you choose to record a video', 'Notifications: to tell you about matches, likes and messages'),
      ],
    },
    {
      title: 'Services the app connects to',
      blocks: [
        p('VAIIYA does not store your profile, photos, likes or messages on its own servers. To work, the app connects to services run by others:'),
        ul(
          'Nostr relays, among them relay.primal.net, nos.lol and relay.damus.io: they store and pass on profiles, likes and messages',
          'Primal (primal.net): a service for profile information and message history, and the default host for your photos',
          'Other media hosts: photos of other people load directly from the server they chose',
          'Photon (photon.komoot.io): city search',
          'Google: ads through AdMob and payments through Google Play',
          'vaiiya.vercel.app: our list of blocked accounts, which the app downloads',
        ),
        p('Like any server you connect to, these services can see your device’s IP address. They have their own privacy practices, which we do not control.'),
      ],
    },
    {
      title: 'Advertising and purchases',
      blocks: [
        p('PEEKHOLE is free and shows occasional ads between profiles, labelled “Ad”. Where the law requires it, the app asks for your consent first. We do not pass your dating profile to AdMob. ' + ADS_NOTE),
        p('PEEKHOLE Premium removes the ads. It is a subscription through Google Play, which handles the payment. We never see your payment details. You can cancel in Google Play at any time.'),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [
        p('In the app, open Profile and choose “Delete my dating profile” at the bottom. This empties your dating profile, ends all your matches, wipes the dating data on your device and asks the relays to delete your profile and PEEKHOLE photo posts.'),
        p('Relays and media hosts are independent. Most honour such a request, but we cannot force them, and copies may remain. The account deletion page explains all steps, and how to ask us for help: vaiiya@googlegroups.com.'),
      ],
    },
    {
      title: 'Age and safety',
      blocks: [
        p('PEEKHOLE is for adults aged 18 and over. You can report, block and unmatch people in the app. Read how we handle reports in our child safety standards.'),
      ],
    },
  ],
  'ink-world': [
    {
      title: 'Your data',
      blocks: [
        p('INK WORLD has no account, no sign-up and no analytics of its own. We do not receive any data about you.'),
        p('Your progress and coins, and whether you own the full game, are saved only on your device.'),
      ],
    },
    {
      title: 'Buying the full game',
      blocks: [
        p('The full game is an optional one-time purchase. Google Play handles the payment; we never see your name or card details. To check the purchase the app contains Google Play Billing, which connects to Google Play and may send technical information to Google. Google’s privacy policy applies: https://policies.google.com/privacy.'),
      ],
    },
    {
      title: 'Children',
      blocks: [
        p('INK WORLD is made for all ages, including children. It has no ads, no chat and no way to share anything. Coins are earned by playing and cannot be bought.'),
        p('The purchase and the link to this policy sit behind a question for a grown-up.'),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Remove your progress at any time by clearing the app’s storage or uninstalling INK WORLD. Your purchase stays with your Google account. Questions: vaiiya@googlegroups.com.')],
    },
  ],
  pocket: [
    {
      title: 'Your data',
      blocks: [
        p('POCKET has no account and no sign-up. It does not collect or share any data and it does not send anything to us.'),
        p('Your progress and settings are saved on your device. If Android backup is switched on, your device may include them in your own Google account backup.'),
        p('The game itself does not use the internet. It uses vibration, and Google’s billing library adds the permissions for Google Play purchases, internet access and network status.'),
      ],
    },
    {
      title: 'Purchases and advertising',
      blocks: [p('POCKET contains no ads. The first 10 games are free; after that the full game is a single one-time purchase. Coins in the game are earned by playing and cannot be bought.'), p('Google Play handles the payment under Google’s own privacy policy. We never see your payment details. The game only checks with Google Play, on your device, whether you bought the full game. Google’s billing library may send technical diagnostics to Google.')],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Remove your progress at any time by clearing the app’s storage or uninstalling POCKET. Questions: vaiiya@googlegroups.com.')],
    },
  ],
  'hamster-ball': [
    {
      title: 'Your data',
      blocks: [
        p('Hamster Ball has no account and no sign-up. Your progress, coins, unlocked skins and settings are saved on your device and are never sent to us.'),
        p('We do not collect your name, e-mail address or location for the game itself.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('Hamster Ball shows ads from Google AdMob: an optional rewarded ad and occasional interstitial ads. ' + ADS_NOTE + ' Before ads are shown, you see a consent form where you can choose your ad preferences, as required in the EEA, UK and Switzerland.')],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Because your progress is stored on your device, you can remove it at any time by clearing the app’s storage or uninstalling Hamster Ball. We hold no account data about you.')],
    },
    {
      title: 'Contact',
      blocks: [p('For any questions or privacy inquiries, contact us at vaiiya@googlegroups.com.')],
    },
  ],
  hexmoji: [
    {
      title: 'Your data',
      blocks: [
        p('HEXMOJI does not require an account or sign-up. Your progress, settings and unlocked emoji pieces live on your device.'),
        p('In its Google Play Data safety section, HEXMOJI declares that it does not collect or share user data.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('HEXMOJI contains ads and is ad-free during matches. ' + ADS_NOTE)],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Because your progress is stored on your device, you can remove it at any time by clearing the app’s storage or uninstalling HEXMOJI. We hold no account data about you.')],
    },
  ],
  flapmoji: [
    {
      title: 'Your data',
      blocks: [
        p('FlapMoji has no account and no sign-up. Your progress stays on your phone and is never sent to us.'),
        p('In its Google Play Data safety section, FlapMoji declares that it collects and shares device or other IDs (the advertising identifier) for advertising, and that data is encrypted in transit.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [
        p('FlapMoji is free to play and supported by occasional full-screen ads between runs. There are no ads to continue a run. ' + ADS_NOTE),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [
        p('Your game progress and settings are stored only on your device; clear the app’s storage or uninstall FlapMoji to remove them. Advertising identifiers are handled by Google; you can reset or limit yours in your device settings (Android: Settings → Privacy → Ads).'),
      ],
    },
  ],
  'jelly-chess': [
    {
      title: 'Your data',
      blocks: [
        p('Jelly Chess has no account and no sign-up. Your progress, stars, settings and chosen language stay on your device and are never sent to us.'),
        p('Jelly Chess does not contain ads and does not use the advertising identifier. It is made for players of all ages, including children, and follows the Google Play Families policy.'),
        p('The Unity services used by the game’s purchase library may process device identifiers and basic diagnostic data to keep the game working. We do not use this data for advertising and do not combine it with any personal information about you.'),
      ],
    },
    {
      title: 'Purchases',
      blocks: [
        p('The game has one optional one-time purchase, “Volledig spel”, which unlocks all lessons and opponents. Payments are handled by Google Play. We never see or store your card or payment details.'),
        p('Before any purchase the game asks an adult question (a short multiplication) so that children cannot buy by accident. This check happens on the device and nothing is stored.'),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [
        p('Because your progress is stored only on your device, you can remove it at any time by clearing the app’s storage or uninstalling Jelly Chess. We hold no account data about you. A purchase can be restored on a new device through the same Google Play account.'),
      ],
    },
  ],
  'emoji-blocks': [
    {
      title: 'Your data',
      blocks: [p('In its Google Play Data safety section, Emoji Blocks declares that it does not collect or share user data. The iPhone version on the App Store is a paid app and declares in its App Privacy details that it does not collect any data.')],
    },
    {
      title: 'Advertising',
      blocks: [p('The Android version of Emoji Blocks contains ads. ' + ADS_NOTE), p('The iPhone version on the App Store is a paid app and contains no ads, no advertising identifier and no tracking.')],
    },
    {
      title: 'Deleting your data',
      blocks: [p('We do not hold personal data about you for Emoji Blocks. You can reset your game data by clearing the app’s storage (Android) or deleting the app (iPhone). For any other request, contact us.')],
    },
  ],
  matchmoji: [
    {
      title: 'Your data',
      blocks: [p('Matchmoji follows the general VAIIYA privacy policy. The data it handles is also listed in the Data safety section of its Google Play listing.')],
    },
    {
      title: 'Deleting your data',
      blocks: [p('You can reset your game data by clearing the app’s storage or uninstalling Matchmoji. For any other request, contact us.')],
    },
  ],
  marblitz: [
    {
      title: 'Your data',
      blocks: [
        p('MARBLITZ does not require an account or sign-up. Your progress and settings live on your device.'),
        p('In its Google Play Data safety section, MARBLITZ declares that it does not collect or share user data.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('MARBLITZ is free to play. Optional rewarded ads give you an extra reroll; you never have to watch an ad to keep playing. ' + ADS_NOTE)],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Because your progress is stored on your device, you can remove it at any time by clearing the app’s storage or uninstalling MARBLITZ. We hold no account data about you.')],
    },
  ],
  'falling-marbles': [
    {
      title: 'Your data',
      blocks: [
        p('Falling Marbles has no account and no sign-up. Your levels, gems, unlocks and settings are stored on your device.'),
        p('In its Google Play Data safety section, Falling Marbles declares that it collects and shares the following data, and that data is encrypted in transit:'),
        ul('Device or other IDs (such as the advertising identifier)', 'App activity: app interactions', 'App info and performance: crash logs and diagnostics', 'Approximate location'),
        p('This data is handled by the advertising and diagnostics services built into the game, as described in Section 5 of the general VAIIYA privacy policy.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('Falling Marbles is free to play and contains ads. ' + ADS_NOTE)],
    },
    {
      title: 'Deleting your data',
      blocks: [
        p('Your game progress is stored only on your device; clear the app’s storage or uninstall Falling Marbles to remove it. We do not hold an account for you, so there is no account data to delete. Advertising identifiers are handled by Google; you can reset or limit yours in your device settings (Android: Settings → Privacy → Ads). For any other request, contact us.'),
      ],
    },
  ],
  'mini-marbles': [
    {
      title: 'Your data',
      blocks: [
        p('Mini Marbles has no account and no sign-up. Your maps, stars, unlocks, achievements and settings are stored on your device.'),
        p('In its Google Play Data safety section, Mini Marbles declares that it collects and shares the following data, and that data is encrypted in transit:'),
        ul('Device or other IDs (such as the advertising identifier)', 'App activity: app interactions', 'App info and performance: diagnostics', 'Approximate location'),
        p('This data is handled by the advertising and diagnostics services built into the game, as described in Section 5 of the general VAIIYA privacy policy.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('Mini Marbles is free to play and contains ads. ' + ADS_NOTE)],
    },
    {
      title: 'Deleting your data',
      blocks: [
        p('Your game progress is stored only on your device; clear the app’s storage or uninstall Mini Marbles to remove it. We do not hold an account for you, so there is no account data to delete. Advertising identifiers are handled by Google; you can reset or limit yours in your device settings (Android: Settings → Privacy → Ads). For any other request, contact us.'),
      ],
    },
  ],
  pixeltris: [
    {
      title: 'Your data',
      blocks: [
        p('PIXELTRIS does not require an account or sign-up and plays fully offline. Your progress, trophies and settings live on your device.'),
        p('In its Google Play Data safety section, PIXELTRIS declares that it does not collect or share user data.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('PIXELTRIS contains ads. ' + ADS_NOTE)],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Because your progress is stored on your device, you can remove it at any time by clearing the app’s storage or uninstalling PIXELTRIS. We hold no account data about you.')],
    },
  ],
  sumoji: [
    {
      title: 'Your data',
      blocks: [
        p('SUMOJI does not require an account or sign-up and works offline. Your progress, unlocked emoji themes and settings live on your device.'),
        p('In its Google Play Data safety section, SUMOJI declares that it does not collect or share user data.'),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Because your progress is stored on your device, you can remove it at any time by clearing the app’s storage or uninstalling SUMOJI. We hold no account data about you.')],
    },
  ],
  voxtape: [
    {
      title: 'Your podcasts',
      blocks: [
        p('VOXTAPE plays podcasts from RSS feeds. To show and play an episode, the app downloads the feed and audio directly from the podcast’s own publisher or host; those servers see a normal web request, as with any podcast player.'),
        p('Your subscriptions, playback position and settings are stored on your device. VOXTAPE has no account and no sign-up.'),
      ],
    },
    {
      title: 'Other data',
      blocks: [
        p('In its Google Play Data safety section, VOXTAPE declares that it does not collect or share user data.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [p('VOXTAPE contains ads. ' + ADS_NOTE)],
    },
    {
      title: 'Deleting your data',
      blocks: [p('Because your subscriptions and settings are stored on your device, you can remove them at any time by clearing the app’s storage or uninstalling VOXTAPE. We hold no account data about you.')],
    },
  ],
  tapedeck: [
    {
      title: 'Your recordings',
      blocks: [
        p('TapeDeck uses your microphone to record voice memos. Live dictation uses on-device speech recognition, so no complex cloud setup is needed.'),
        p('Your recordings and their transcripts are your content. You manage them in the memo library inside the app.'),
      ],
    },
    {
      title: 'Other data',
      blocks: [
        p('In its Google Play Data safety section, TapeDeck declares that it collects and shares device or other IDs, and that data is encrypted in transit. How Google handles advertising and device identifiers is described in Section 5 of the general VAIIYA privacy policy.'),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [p('To have data related to TapeDeck deleted, contact us and tell us what you would like removed.')],
    },
  ],
  feedme: [
    {
      title: 'Public posts',
      blocks: [
        p('FeedMe displays public messages. Posts are public by nature and can be seen by anyone.'),
        p('FeedMe is built on decentralized communication. Your posts travel across an open network of independent servers. We build and maintain the app; we do not operate that network and we do not host your posts or media on our own servers.'),
        p('Because of that, we cannot delete content from the network itself. We do control what the app shows. Do not post anything you do not want others to see.'),
      ],
    },
    {
      title: 'Your account and key',
      blocks: [
        p('FeedMe does not use an email-and-password account. Your account is a private key that only you hold, stored on your device. Back up your key in Settings: if you lose it, nobody can recover your account.'),
        p('FeedMe has no wallet and no payments, and it sends no push notifications.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [
        p('FeedMe is free and supported by occasional ads between posts, always labelled “Ad”. To serve and measure ads, the app uses your device’s advertising identifier (advertising ID). ' + ADS_NOTE),
      ],
    },
    {
      title: 'How deletion works',
      blocks: [
        p('To delete your FeedMe data from the app, wipe the key in the app. Once the key is wiped it cannot be recovered. Posts that were already published to the network may remain on independent servers, which VAIIYA does not control.'),
      ],
    },
    {
      title: 'Age and safety',
      blocks: [
        p('FeedMe is for adults aged 18 and over. You can mute accounts and report content in the app. Read how we handle reports in our child safety standards, linked below.'),
      ],
    },
  ],
  snapmatic: [
    {
      title: 'Public photos and posts',
      blocks: [
        p('SNAPMATIC is a photo app. Photos, captions, hashtags, comments and likes are public by nature and can be seen by anyone.'),
        p('SNAPMATIC is built on decentralized communication (Nostr). Your photos travel across an open network of independent servers and media hosts. We build and maintain the app; we do not operate that network, and we do not host your photos on our own servers.'),
        p('Content published to the network cannot be changed or deleted by us once it has been broadcast. Do not post anything you do not want to share publicly.'),
      ],
    },
    {
      title: 'Your account and identity',
      blocks: [
        p('SNAPMATIC does not use an email-and-password account. Your account is a private key that only you hold, stored on your device. Back up your key in Settings: if you lose it, nobody can recover your account.'),
        p('SNAPMATIC has no wallet and no payments, and it sends no push notifications.'),
      ],
    },
    {
      title: 'Camera and your photos',
      blocks: [
        p('Photos are taken with the in-app camera. SNAPMATIC does not scan or read your photo gallery in the background. Before a photo is shared, it is re-encoded so that location data (GPS) and other camera metadata are removed.'),
        ul('Camera: to take the photos you post', 'Internet and network state: to connect to the network and load photos'),
        p('SNAPMATIC does not access your contacts or your location. It only uses the camera, and the microphone only if you choose to record audio or video.'),
      ],
    },
    {
      title: 'Services the app connects to',
      blocks: [
        p('SNAPMATIC does not run servers that store your photos, captions or comments. To work, the app connects to services that other parties run:'),
        ul(
          'Nostr relays: independent servers that store and pass on posts, likes and comments. They are run by many different people and organisations, and each relay decides for itself what it keeps or removes.',
          'A feed and search service operated by Primal (primal.net): the app asks it for feeds, search results and profile information.',
          'A media host (a Blossom server operated by Primal, blossom.primal.net): your photo is uploaded there when you press Post, and your post links to it.',
        ),
        p('Like any server you connect to, these services can see your device’s IP address and your public key. They have their own privacy practices, which we do not control. VAIIYA does not receive or store your photos, captions or comments on its own servers.'),
        p('SNAPMATIC is a client on the Nostr network: an app for reading and publishing on it, nothing more. We do our best to keep our own app safe and pleasant, but we have no influence over the Nostr network itself or over the relays and media hosts that make it up. Because the network is decentralised, published content is held by those independent parties, and whoever operates a relay or media host is responsible for what it stores.'),
        p('What we do control is what the app shows: you can report and mute in the app, and we can hide accounts for everyone through our blocklist. See our child safety standards for how we handle reports.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [
        p('SNAPMATIC is free and supported by occasional ads between photos, always labelled “Sponsored”. To serve and measure ads, the app uses your device’s advertising identifier (advertising ID). ' + ADS_NOTE),
      ],
    },
    {
      title: 'How deletion works',
      blocks: [
        p('To delete your SNAPMATIC data from the app, wipe the key in the app. Once the key is wiped it cannot be recovered. Photos that were already published to the network may remain on independent servers and media hosts, which VAIIYA does not control.'),
      ],
    },
    {
      title: 'Age and safety',
      blocks: [
        p('SNAPMATIC is for adults aged 18 and over. You can mute accounts and report content in the app. Read how we handle reports in our child safety standards, linked below.'),
      ],
    },
  ],
  relays: [
    {
      title: 'Public media and posts',
      blocks: [
        p('RELAYS is a media-first social app for short videos and photography. Posts, media, comments, and likes are public by nature and can be seen by anyone.'),
        p('RELAYS is built on decentralized communication across an open network of independent relays (Nostr). We develop and maintain the app; we do not operate the global relay network, nor do we host your media on proprietary central servers.'),
        p('Because posts travel over independent public relays, content published to the network cannot be modified or deleted by us once broadcast. Always exercise care and do not publish private media or information you do not wish to share publicly.'),
      ],
    },
    {
      title: 'Your account and keys',
      blocks: [
        p('RELAYS does not use traditional email/password credentials or centralized accounts. Your identity is a cryptographic key pair generated and stored locally on your device.'),
        p('RELAYS has no internal wallets, no cryptocurrency transactions, and no payment processing. Back up your private key securely: if you lose it, your account cannot be recovered.'),
      ],
    },
    {
      title: 'Advertising',
      blocks: [
        p('RELAYS is free to use and supported by occasional native ads displayed inline within the media feed, clearly marked as sponsored. To serve and measure relevant ads, the app uses Google AdMob and your device’s advertising identifier (advertising ID). ' + ADS_NOTE),
      ],
    },
    {
      title: 'Permissions',
      blocks: [
        ul(
          'Camera: to capture photos and videos directly within the app for publishing.',
          'Photos & Media: to select and attach existing photos or videos from your device.',
          'Internet and Network state: to connect to open relays and stream media.',
        ),
        p('RELAYS does not access your contacts, continuous location, microphone outside of video recording, or background storage.'),
      ],
    },
    {
      title: 'Data deletion',
      blocks: [
        p('To delete your RELAYS local data and identity, wipe your keys and cache in the app settings, or uninstall the app. Once local keys are removed, your device will no longer access that identity.'),
      ],
    },
    {
      title: 'Age and safety',
      blocks: [
        p('RELAYS is intended for adults aged 18 and older. In-app reporting and user muting are provided to help users manage their content experience.'),
      ],
    },
  ],
  relay: [
    {
      title: 'Your messages',
      blocks: [
        p('RELAY is a private messenger. Every message is encrypted end to end on your phone before it leaves it, so that only you and the people you write to can read it. We build and maintain the app. We do not run a server that your messages pass through, and we cannot read them.'),
        p('Messages travel over relays: independent servers run by many different people and organisations, not by VAIIYA. A relay sees an encrypted packet, its size, the time it arrived and the public key it is addressed to. It cannot read the message or see who sent it. A relay may keep what it receives for as long as it likes, and neither we nor you can make it delete that.'),
      ],
    },
    {
      title: 'Your account and key',
      blocks: [
        p('RELAY does not ask for a phone number, an email address or a name, and there is no account on a server of ours. Your identity is a key pair: a private key that only you hold and a public key you share. On Android the private key is stored in the Android Keystore, or stays in an external signer app of your choice. On iPhone it is stored in the iOS Keychain of that device, readable only while the device is unlocked, and there is no external signer. Back up your key when RELAY asks you to: if you lose it, nobody can recover your account.'),
        p('If you choose a name or a picture for your profile, they are published openly on the network and anybody can read them. Your public key is public by nature.'),
      ],
    },
    {
      title: 'Photos, videos and voice messages',
      blocks: [
        p('A photo you send is encrypted on your phone with a one-time key and uploaded to a media server. The server stores an encrypted file it cannot open; the key travels inside the encrypted message. Videos, and voice messages on Android, work the same way: a voice message is recorded on your phone only after you tap the microphone, encrypted there and uploaded as a file the server cannot open. The temporary recording is deleted once it is sent or cancelled. A profile picture is uploaded unencrypted and is public. Loading other people’s pictures is off by default; when you turn it on, the host of a picture can see your IP address. Photos in a message request are only downloaded after you accept the chat. On iPhone, a photo is added to your photo library only when you tap Save, and iOS then asks permission to add photos only.'),
        p('Every relay and media server you connect to sees your IP address, as with any internet service. A VPN hides it.'),
      ],
    },
    {
      title: 'Permissions',
      blocks: [
        ul('Camera: only to scan a contact’s QR code. Images are not stored or sent (Android and iPhone)', 'Face ID (iPhone): only to lock the app. The app never receives your face data', 'Microphone (Android only): only while you record a voice message, after you tap the microphone button and allow it. Nothing is recorded in the background', 'Notifications: to tell you about new messages. You choose how much a notification shows', 'Foreground service and start at boot (Android only): to keep a connection to your relays so that messages arrive while the app is closed. A permanent notification shows while this runs, and you can switch it off in the settings. The iPhone app has no notifications and no background connection yet', 'Internet and network state: to reach the relays'),
        p('RELAY does not read your contacts, your location or your photo library. You pick a photo or video yourself when you want to send one.'),
      ],
    },
    {
      title: 'Payments',
      blocks: [
        p('RELAY Premium is a subscription sold through Google Play on Android and through the App Store on iPhone. Google or Apple handles the payment and tells the app only whether a subscription is active on your account. We never see your name, card or other payment details.'),
        p('RELAY contains no advertising, no analytics and no tracking.'),
      ],
    },
    {
      title: 'How deletion works',
      blocks: [
        p('Your chats, contacts, settings and downloaded photos, videos and voice messages are stored on your phone only. Signing out in the app removes them from the phone (on iPhone, downloaded photos are also kept out of iCloud and computer back-ups), and a back-up you made yourself is an encrypted file that you keep or delete. Messages that others have already received, and anything published to relays, cannot be recalled by us. You can delete a message for everyone, which sends a request that other apps may or may not follow.'),
      ],
    },
    {
      title: 'Age and safety',
      blocks: [
        p('RELAY is for adults aged 18 and over. You can block anyone, and a message from someone you do not know stays in message requests until you accept it. You can also report a contact in the app: that opens an email to vaiiya@googlegroups.com that contains only the public key of that contact and whatever you add yourself.'),
      ],
    },
  ],
  sticktic: [
    {
      title: 'Your stickers and favourites',
      blocks: [
        p('STICKTIC does not require an account or sign-up. Your favourites, recent stickers and search history are stored locally on your device in application storage.'),
        p('STICKTIC does not collect, store or share personal contact information, identity data, chats or messages.'),
      ],
    },
    {
      title: 'WhatsApp integration',
      blocks: [
        p('STICKTIC uses the official WhatsApp Stickers Content Provider interface to enable adding sticker packs to WhatsApp on your device.'),
        p('STICKTIC has no access to your WhatsApp messages, chat conversations, contacts or account details. The communication is one-way: delivering sticker image files into WhatsApp upon your confirmation.'),
      ],
    },
    {
      title: 'Advertising and device identifiers',
      blocks: [
        p('STICKTIC is free to use and supported by occasional advertisements served through Google AdMob.'),
        p('To serve, personalize, measure and fight fraud in ads, Google AdMob and the Google Mobile Ads SDK collect and transmit device or other IDs (such as the Android Advertising ID / AAID) along with standard technical device diagnostics to Google.'),
        p('All data transmitted by the Google Mobile Ads SDK is encrypted in transit using standard HTTPS/TLS protocols. ' + ADS_NOTE),
      ],
    },
    {
      title: 'Google Play Data Safety declaration',
      blocks: [
        p('In accordance with the Google Play User Data policy, STICKTIC declares the following data practices:'),
        ul(
          'Device or other IDs: Collected and shared with third-party ad networks (Google AdMob) for Advertising, Marketing and Analytics purposes.',
          'Data encryption: All data transmitted off-device is encrypted in transit (HTTPS).',
          'No personal data collected: No name, email address, phone number, location, financial or health data is collected or shared.',
        ),
      ],
    },
    {
      title: 'Managing and deleting your data',
      blocks: [
        p('Because all app preferences, favourites and history are stored locally on your device, you can delete them at any time by clearing the app’s storage or uninstalling STICKTIC. We do not maintain user accounts on our servers.'),
        p('You can reset or opt out of personalized advertising identifiers at any time through your Android device settings (Settings → Privacy → Ads).'),
        p('For any questions or privacy inquiries, contact us at vaiiya@googlegroups.com.'),
      ],
    },
  ],
  dump: [
    {
      title: 'Your data',
      blocks: [
        p('DUMP has no account and no sign-up. Everything you dump (text, links, photos, videos, voice memos, files, tags and reminders) is stored on your device only. It is never sent to us or to any server, and VAIIYA cannot see it.'),
        p('DUMP has no ads, no analytics and no trackers.'),
      ],
    },
    {
      title: 'Permissions',
      blocks: [
        ul(
          'Microphone: only when you record a voice memo.',
          'Photos, videos and files: picked with the system pickers, so DUMP only receives what you choose. Photos and videos taken with the camera use the camera app of your phone.',
          'Notifications and alarms: to show the reminders you set, at the time you choose.',
          'Share: when you share something to DUMP from another app, DUMP only receives what you send.',
        ),
      ],
    },
    {
      title: 'DUMP Pro and payments',
      blocks: [
        p('DUMP Pro is a subscription handled entirely by Google Play. Google processes your payment; DUMP and VAIIYA never see your payment details. If your subscription ends, your dumps stay on your device and stay accessible.'),
      ],
    },
    {
      title: 'Backups',
      blocks: [
        p('You can export a backup as a ZIP file and share it where you choose. The backup is not encrypted, so store it somewhere you trust. You can restore it in DUMP at any time.'),
      ],
    },
    {
      title: 'Deleting your data',
      blocks: [
        p('Because everything is stored on your device, you can remove it at any time by deleting items in the app, clearing the app’s storage or uninstalling DUMP. We hold no account data about you. Export a backup first if you want to keep your dumps.'),
        p('For any questions or privacy inquiries, contact us at vaiiya@googlegroups.com.'),
      ],
    },
  ],
}
