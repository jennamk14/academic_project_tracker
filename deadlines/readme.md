# Conference Deadline Tracker

A minimal, dark-themed website for tracking academic conference deadlines in your research area.

## 🎯 Quick Start

This tracker comes pre-loaded with conferences in Robotics, Computer Vision, and Systems/Edge Computing. **Customize it for your field!**

### How to Add Your Own Conferences

1. **Open the tracker**: Navigate to `deadlines/index.html` in your browser or serve it locally
2. **Edit the conference list**: Open `deadlines/index.html` in a text editor
3. **Find the conferences array** (around line 50)
4. **Add your conferences** using this format:

```javascript
{
    short: "CONF",                              // Abbreviation (e.g., "NeurIPS")
    name: "Full Conference Name",               // Full name
    deadline: "2026-04-08T23:59:00-12:00",     // ISO format, -12:00 for AoE timezone
    conf_date: "Month DD-DD, YYYY",             // Conference dates
    location: "City, Country",                  // Location
    url: "https://conference-website.org",      // Conference website
    note: "Optional note"                       // Optional: add special notes
}
```

### For Conferences with Unknown Deadlines

Use `deadline: null` and provide an estimate:

```javascript
{
    short: "ICML",
    name: "International Conference on Machine Learning",
    deadline: null,
    deadline_estimate: "~Jan 2026",             // Your best guess
    conf_date: "July 13-19, 2026",
    location: "Vienna, Austria",
    url: "https://icml.cc/2026"
}
```

## 📋 Example Conferences by Field

### Machine Learning / AI
- NeurIPS, ICML, ICLR, AAAI, IJCAI, KDD

### Natural Language Processing
- ACL, EMNLP, NAACL, COLING

### Computer Vision
- CVPR, ICCV, ECCV, WACV

### Robotics
- ICRA, IROS, RSS, CoRL, HRI

### Systems / Networking
- SIGCOMM, NSDI, OSDI, SOSP, ATC

### Human-Computer Interaction
- CHI, UIST, UbiComp, CSCW

### Software Engineering
- ICSE, FSE, ASE, ISSTA

## 🎨 Customization Tips

### Organize by Your Research Areas

Group conferences by category in the `conferences` array:

```javascript
const conferences = [
    // === MY PRIMARY FIELD ===
    { short: "CONF1", name: "...", ... },
    { short: "CONF2", name: "...", ... },

    // === RELATED AREAS ===
    { short: "CONF3", name: "...", ... },

    // === WORKSHOPS ===
    { short: "WORKSHOP1", name: "...", ... },
];
```

### Remove Pre-loaded Conferences

Simply delete the conference entries you don't need from the array.

### Update Deadlines Annually

Each year, update the deadlines for recurring conferences. The tracker automatically:
- Sorts by deadline (upcoming first)
- Color-codes urgency (🟢 green → 🟡 yellow → 🔴 red)
- Shows countdown timers
- Moves passed deadlines to the bottom

## 📊 Current Conferences Tracked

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

> **Note**: ✓ indicates the deadline has passed. Replace these with your field's conferences!

## 🚀 Deployment Options

### Option 1: Local Use (Easiest)

Just open `deadlines/index.html` in your browser:

```bash
# macOS
open deadlines/index.html

# Linux
xdg-open deadlines/index.html

# Windows
start deadlines/index.html
```

Or serve it locally:

```bash
cd deadlines
python3 -m http.server 8000
# Visit http://localhost:8000
```

### Option 2: GitHub Pages (Public)

1. Create a new repo (e.g., `conference-deadlines`)
2. Upload `index.html` to the repo
3. Go to **Settings → Pages**
4. Under "Source", select **Deploy from a branch**
5. Select `main` branch and `/ (root)` folder
6. Click **Save**

Your site will be live at `https://yourusername.github.io/conference-deadlines/`

### Option 3: Automated Weekly Reminders

The included GitHub Actions workflow (`.github/workflows/check-deadlines.yml`) will:
- Run every Monday at 9am UTC
- Create a GitHub Issue reminding you to check TBD deadlines
- Can be triggered manually via the Actions tab

**Required:** Go to **Settings → Actions → General** and enable "Allow GitHub Actions to create and approve pull requests".

## 🔔 Setting Up Notifications

### Email Reminders

Add calendar entries for each deadline with email reminders:
1. Visit the conference website from the tracker
2. Add deadline to your calendar (e.g., Google Calendar)
3. Set reminders: 1 month, 2 weeks, 3 days before

### Slack/Discord Integration

Connect your calendar to Slack or Discord for team reminders.

## 💡 Pro Tips

1. **Update Early**: Check conference websites in January for the year's deadlines
2. **Track Deadlines**: Bookmark the tracker page or pin the tab
3. **Share with Lab**: Deploy on GitHub Pages and share with your research group
4. **Rolling Deadlines**: For journals with rolling submissions, use the `note` field
5. **Workshop Deadlines**: Add workshop deadlines 2-3 months before the main conference

## 🌟 Features

- ⚡ **Auto-sorts** by deadline (upcoming first, then TBD, then passed)
- 🎨 **Color-coded urgency** (green → yellow → red)
- ⏱️ **Countdown timers** update in real-time
- 📱 **Responsive design** works on mobile
- 🚫 **No dependencies** - single HTML file, works offline
- 🌓 **Dark theme** easy on the eyes

## 🤝 Community Lists

Check these resources for comprehensive deadline lists:
- [AI Conference Deadlines](https://aideadlin.es/)
- [Security Deadlines](https://sec-deadlines.github.io/)
- [Computer Vision Deadlines](https://creedline.github.io/ee-deadlines/)
- [NLP Deadlines](https://aclweb.org/aclwiki/Conference_acceptance_rates)

Use these to populate your personalized tracker!

---

**Made for researchers, by researchers** 🎓

*Customize this tracker to match your research area and never miss a deadline!*
