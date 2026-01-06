# Conference Deadline Tracker

A minimal, dark-themed website for tracking academic conference deadlines.

## Conferences Tracked

### Robotics
| Conference | Deadline | Event Date | Location |
|------------|----------|------------|----------|
| ICRA 2026 | Sep 15, 2025 ✓ | June 1-5, 2026 | Vienna |
| RSS 2026 | ~Jan 2026 | July 13-17, 2026 | Sydney |
| IROS 2026 | ~Mar 2026 | Sep 27 - Oct 1, 2026 | Pittsburgh |
| CoRL 2026 | ~Jun 2026 | Fall 2026 | Austin, TX |

### Computer Vision
| Conference | Deadline | Event Date | Location |
|------------|----------|------------|----------|
| CVPR 2026 | Nov 13, 2025 ✓ | June 3-7, 2026 | Denver, CO |
| ECCV 2026 | Mar 6, 2026 | Sep 29 - Oct 4, 2026 | Malmö, Sweden |

### Systems / Edge Computing
| Conference | Deadline | Event Date | Location |
|------------|----------|------------|----------|
| SenSys 2026 | Jul 1, 2025 ✓ | CPS-IoT Week 2026 | TBA |
| SC26 | Apr 8, 2026 | Nov 15-20, 2026 | Chicago |
| SEC 2026 | ~Jun 2026 | Fall 2026 | TBA |
| ACSOS 2026 | ~Apr 2026 | Sep 7-11, 2026 | Cesena, Italy |
| IMWUT | Rolling (Feb/May/Nov 1) | UbiComp Fall 2026 | TBA |

## Setup

### GitHub Pages

1. Create a new repo (e.g., `conf-deadlines`)
2. Upload `index.html` to the repo
3. Create `.github/workflows/check-deadlines.yml` (see below)
4. Go to **Settings → Pages**
5. Under "Source", select **Deploy from a branch**
6. Select `main` branch and `/ (root)` folder
7. Click **Save**

Your site will be live at `https://yourusername.github.io/conf-deadlines/`

### Automated Weekly Checks

The included GitHub Actions workflow (`.github/workflows/check-deadlines.yml`) will:
- Run every Monday at 9am UTC
- Create a GitHub Issue reminding you to check TBD deadlines
- Can be triggered manually via the Actions tab

**Required:** Go to **Settings → Actions → General** and enable "Allow GitHub Actions to create and approve pull requests" (for issue creation).

### Customization

Edit the `conferences` array in `index.html` to add/remove conferences:

```javascript
{
    short: "CONF",
    name: "Full Conference Name",
    deadline: "2026-04-08T23:59:00-12:00",  // ISO format, -12:00 for AoE
    conf_date: "Month DD-DD, YYYY",
    location: "City, Country",
    url: "https://conference-website.org",
    note: "Optional note"
}
```

For conferences without announced deadlines, use:
```javascript
{
    short: "CONF",
    deadline: null,
    deadline_estimate: "~Month YYYY",
    // ... rest of fields
}
```

## Features

- Auto-sorts by deadline (upcoming first, then TBD, then passed)
- Color-coded urgency (green → yellow → red)
- Countdown updates in real-time
- Responsive design
- No dependencies, single HTML file