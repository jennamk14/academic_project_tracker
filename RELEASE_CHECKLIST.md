# 🚀 Template Release Checklist

Use this checklist when preparing the template for student distribution.

## Pre-Release

- [ ] Test full installation on clean machine
- [ ] Verify all npm dependencies install correctly
- [ ] Run `npm run setup:student` and verify it works
- [ ] Test all major features (board, goals, deadlines, tags)
- [ ] Clear any personal data from database
- [ ] Update version number in package.json

## Documentation

- [ ] Review STUDENT_README.md for clarity
- [ ] Update STUDENT_ASSIGNMENT.md with correct dates
- [ ] Verify all screenshots are up-to-date
- [ ] Check all links in documentation
- [ ] Add semester-specific deadlines to template

## Code Cleanup

- [ ] Remove any personal projects from seed data
- [ ] Clear console.log debugging statements
- [ ] Ensure error messages are helpful
- [ ] Verify all TODO comments are addressed
- [ ] Run linter/prettier if configured

## Repository Setup

- [ ] Create clean repository (or use template feature)
- [ ] Add appropriate .gitignore
- [ ] Create releases/tags for versions
- [ ] Write clear commit messages
- [ ] Add topics/keywords to GitHub repo

## Student-Facing Materials

- [ ] Create video walkthrough (optional but helpful)
- [ ] Prepare FAQ document
- [ ] Set up discussion board/issues for questions
- [ ] Create sample data for demonstrations
- [ ] Prepare troubleshooting guide

## Testing

- [ ] Test on Windows, Mac, and Linux (if possible)
- [ ] Verify node version requirements (document minimum)
- [ ] Test with fresh `npm install`
- [ ] Verify backup script works
- [ ] Check database initialization

## Distribution

### GitHub Template Method
- [ ] Enable "Template repository" in GitHub settings
- [ ] Test template creation process
- [ ] Verify template includes all necessary files
- [ ] Add clear README to template

### ZIP Download Method
- [ ] Create clean export without node_modules
- [ ] Include setup instructions in ZIP
- [ ] Test extraction and setup on another machine
- [ ] Verify file permissions (especially shell scripts)

### Course Management System
- [ ] Create assignment in LMS
- [ ] Upload necessary files
- [ ] Link to GitHub repository
- [ ] Set up submission requirements

## Communication

- [ ] Announce to students with clear instructions
- [ ] Provide office hours for setup help
- [ ] Create getting-started video/tutorial
- [ ] Share troubleshooting tips
- [ ] Set expectations for updates

## Post-Release

- [ ] Monitor for common issues
- [ ] Create FAQ based on student questions
- [ ] Document solutions to problems
- [ ] Consider creating hotfix releases
- [ ] Gather feedback for next semester

## Version Management

Suggested versioning:
- `1.0.0` - Initial release for semester
- `1.1.0` - Minor improvements mid-semester
- `1.0.1` - Hotfixes for bugs
- `2.0.0` - Major changes for next semester

## Template Variants

Consider creating variants for:
- [ ] Undergraduate vs. Graduate students
- [ ] Different research areas
- [ ] International students (date formats, etc.)
- [ ] Different semester lengths

## Maintenance

- [ ] Schedule bi-weekly check-ins during semester
- [ ] Plan for mid-semester survey
- [ ] Collect improvement suggestions
- [ ] Document desired features for next version

---

**Last Updated**: [Date]
**Semester**: [Semester/Year]
**Tested On**: [OS versions]
