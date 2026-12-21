# Igor Zhavoronkin portfolio

The one-page portfolio preview follows the approved desktop and mobile frames in [ILarkin Profile v2](https://www.figma.com/design/kvkYbfiZDKDOZnRKkmsKpf?node-id=104-846).

See the [portfolio plan](docs/PORTFOLIO_PLAN.md) for v1 scope, preview status and launch checks. The [content editing guide](docs/PORTFOLIO_PLAN.md#content-editing-without-a-cms) explains where to edit the page and how to review each section before launch.

## Local preview

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3031
```

Open [http://127.0.0.1:3031](http://127.0.0.1:3031). For live editing, run `npm run dev`.

The theme follows the system setting until changed in the header. The browser remembers the choice locally. Email actions open the visitor’s mail client.
