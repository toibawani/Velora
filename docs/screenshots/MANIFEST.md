# Screenshot manifest

Commit e8a1c11. Every image comes from the built app with the fixture backend (scripts/lib/fixtureBackend.js) installed.
The run fails if a route lands somewhere else or shows the setup screen.

| File | Asked for | Final URL | h1 | Viewport | Auth | Theme | Bytes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| after-home-1280-dark.png | http://127.0.0.1:4189/Velora/home | http://127.0.0.1:4189/Velora/home | Black holes | 1280x900 | signed-in | dark | 139879 |
| after-learn-1280-dark.png | http://127.0.0.1:4189/Velora/learn | http://127.0.0.1:4189/Velora/learn | Learn | 1280x900 | signed-in | dark | 93439 |
| after-learn-science-1280-dark.png | http://127.0.0.1:4189/Velora/learn/science | http://127.0.0.1:4189/Velora/learn/science | Science | 1280x900 | signed-in | dark | 107637 |
| after-learn-physics-1280-dark.png | http://127.0.0.1:4189/Velora/learn/science/physics | http://127.0.0.1:4189/Velora/learn/science/physics | Physics | 1280x900 | signed-in | dark | 84745 |
| after-topic-1280-dark.png | http://127.0.0.1:4189/Velora/deep/black-holes | http://127.0.0.1:4189/Velora/deep/black-holes | Black holes | 1280x900 | signed-in | dark | 165293 |
| after-minds-1280-dark.png | http://127.0.0.1:4189/Velora/minds | http://127.0.0.1:4189/Velora/minds | Conversations with the past | 1280x900 | signed-in | dark | 90046 |
| after-mind-einstein-1280-dark.png | http://127.0.0.1:4189/Velora/minds/einstein | http://127.0.0.1:4189/Velora/minds/einstein | Albert Einstein | 1280x900 | signed-in | dark | 106126 |
| after-dictionary-1280-dark.png | http://127.0.0.1:4189/Velora/dictionary | http://127.0.0.1:4189/Velora/dictionary | Dictionary | 1280x900 | signed-in | dark | 93884 |
| after-dictionary-momentum-1280-dark.png | http://127.0.0.1:4189/Velora/dictionary/momentum | http://127.0.0.1:4189/Velora/dictionary/momentum | Momentum | 1280x900 | signed-in | dark | 76635 |
| after-signup-1280-dark.png | http://127.0.0.1:4189/Velora/signup | http://127.0.0.1:4189/Velora/signup | Create account | 1280x900 | signed-out | dark | 31750 |
| after-signin-1280-dark.png | http://127.0.0.1:4189/Velora/login | http://127.0.0.1:4189/Velora/login | Sign in | 1280x900 | signed-out | dark | 25479 |
| after-settings-1280-dark.png | http://127.0.0.1:4189/Velora/me/settings | http://127.0.0.1:4189/Velora/me/settings | Settings | 1280x900 | signed-in | dark | 53602 |
| after-privacy-1280-dark.png | http://127.0.0.1:4189/Velora/privacy | http://127.0.0.1:4189/Velora/privacy | Privacy | 1280x900 | signed-in | dark | 105539 |
| after-terms-1280-dark.png | http://127.0.0.1:4189/Velora/terms | http://127.0.0.1:4189/Velora/terms | Terms of Service | 1280x900 | signed-in | dark | 90793 |
| after-home-360-dark.png | http://127.0.0.1:4189/Velora/home | http://127.0.0.1:4189/Velora/home | Black holes | 360x800 @2x | signed-in | dark | 155738 |
| after-learn-360-dark.png | http://127.0.0.1:4189/Velora/learn | http://127.0.0.1:4189/Velora/learn | Learn | 360x800 @2x | signed-in | dark | 127669 |
| after-topic-360-dark.png | http://127.0.0.1:4189/Velora/deep/black-holes | http://127.0.0.1:4189/Velora/deep/black-holes | Black holes | 360x800 @2x | signed-in | dark | 137283 |
| after-minds-360-dark.png | http://127.0.0.1:4189/Velora/minds | http://127.0.0.1:4189/Velora/minds | Conversations with the past | 360x800 @2x | signed-in | dark | 133059 |
| after-signup-360-dark.png | http://127.0.0.1:4189/Velora/signup | http://127.0.0.1:4189/Velora/signup | Create account | 360x800 @2x | signed-out | dark | 64620 |
| after-home-1280-light.png | http://127.0.0.1:4189/Velora/home | http://127.0.0.1:4189/Velora/home | Black holes | 1280x900 | signed-in | light | 139492 |
| after-topic-1280-light.png | http://127.0.0.1:4189/Velora/deep/black-holes | http://127.0.0.1:4189/Velora/deep/black-holes | Black holes | 1280x900 | signed-in | light | 165489 |

## 360px measurement

- window.innerWidth: 360
- documentElement.clientWidth: 360
- documentElement.scrollWidth: 360
- visualViewport.width: 360
- meta viewport: width=device-width,initial-scale=1
- PNG width: 720px (÷2 = 360)
