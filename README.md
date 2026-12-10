# Portfolio

Personal portfolio for Vikesh Mistry, mechanical engineering student at the University of Waterloo.

Plain HTML, CSS and a little JavaScript. No build step.

## Structure

| Path | What it is |
|---|---|
| `index.html` | Homepage: hero, featured projects, filterable project grid, about, contact |
| `about.html` | About page |
| `projects/ball-and-beam.html` | Ball and beam: motor model, P, integral action, PID-type outer loop, discretization, anti-windup |
| `projects/joint-torque-ml.html` | Joint torque prediction on the SARCOS dataset (ME 597 team project) |
| `projects/hospital-vln.html` | Hospital environment in Isaac Sim and the VLN model comparison plan |
| `projects/robot-arm-4dof.html` | 4-DOF robotic arm (ME 380 group project) |
| `projects/welding-chamber.html` | Inert-gas welding chamber (FuseRing internship) |
| `assets/css/site.css` | All styles |
| `assets/js/main.js` | Project filter chips |
| `assets/img/` | Turtle and ball-beam SVGs, hospital simulation images |
| `assets/files/` | Résumé PDF |

## Preview locally

From this folder:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

The site uses only relative paths, so it works from any Pages URL.

1. Push this folder to a public GitHub repository named `Portfolio`.
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. The site will be served at `https://<user>.github.io/Portfolio/`.

To serve it from a custom domain, add the domain under the same Pages settings and point the domain's DNS to GitHub Pages.
