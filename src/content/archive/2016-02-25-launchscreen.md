---
title: "Custom Launch Screen for iOS"
date: "2016-02-25"
legacyPath: "/2016/02/25/launchscreen"
order: 30
subject: "iOS · Food52"
---

As we get closer to launching the [(Not)Recipes](https://app.food52.com/) app at Food52 there are a bunch of small details that need to be ironed out. One of these details is the launch screen that users first encounter when launching the app.

[According to Apple](https://developer.apple.com/library/ios/documentation/UserExperience/Conceptual/MobileHIG/LaunchImages.html), the launch screen should be something that fits this description:
> Remember, the launch image doesn’t provide you with an opportunity for artistic expression. It’s solely intended to enhance the user’s perception of your app as quick to launch and immediately ready for use.

This means we should have an empty launch screen only showing the basic UI such as the tab bar and its icons and the nav bar. In our case it looks like this:

<figure>
<img src="/images/2016/02/25/blank.png" alt="Launch Screen" width="375" height="667" loading="lazy" decoding="async">
<figcaption>Launch Screen</figcaption>
</figure>

The easiest way to do this is to create a LaunchScreen.storyboard file by going to:

<figure>
<img src="/images/2016/02/25/launch_adding.png" alt="Launch Adding" width="791" height="567" loading="lazy" decoding="async">
<figcaption>Launch Adding</figcaption>
</figure>

After that you’ll need to set the launch screen in the project settings here:

<figure>
<img src="/images/2016/02/25/launch_settings.png" alt="Launch Settings" width="590" height="120" loading="lazy" decoding="async">
<figcaption>Launch Settings</figcaption>
</figure>

Following that it’s just a matter of adding a few dummy UI elements to the storyboard. Since we have a tab bar in our app, we added an empty tab bar and its items to the launch screen storyboard:

<figure>
<img src="/images/2016/02/25/tabbar.png" alt="Tab bar" width="633" height="657" loading="lazy" decoding="async">
<figcaption>Tab bar</figcaption>
</figure>

We also adjusted the height of the navigation bar to reflect what it will look like on launch. Remember to set the Auto Layout constraints on both the tab bar and nav bar in order to keep things looking good on all device sizes.
