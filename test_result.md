#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: |
  Immersive, animated, interactive personal portfolio (frontend-only, mock data).
  Recent bug fixes requested by user:
  1) Remove all education/schooling section, CGPA and other education-related achievements.
  2) Remove LeetCode achievements (but keep LeetCode as a social profile link).
  3) Fix project cards for 2nd and 4th projects — images were rendering below description instead of side-by-side (alternating layout was broken).
  4) Add proper GitHub links to projects:
       - CodeGanak      -> https://github.com/bhaski26/CodeGanak (external)
       - Shop Floor SOP -> https://github.com/bhaski26/shop-floor-sop-assistant (external, "Independent Project")
       - Predictive Stock Modelling -> https://github.com/bhaski26/bank-stock-prediction-lstm-finbert (external, "Academic Project")
       - Real-time Object Detection -> no link, "Academic Project"
  5) Footer wordmark was being cut off ("bhaskargow" only) — should show full name.
  6) The "Email" button in the socials block (Contact section) should open the compose mail
     with the user's email as recipient (mailto behavior), not just copy or open in new tab.

frontend:
  - task: "Remove Education section and its nav link"
    implemented: true
    working: true
    file: "/app/frontend/src/App.js, /app/frontend/src/components/Navbar.jsx, /app/frontend/src/mock/mock.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Removed <Experience /> render from App.js and the Experience nav link from Navbar (desktop pill and mobile fullscreen menu). Nav now only contains Work / About / Contact. The #experience anchor no longer exists on page."
      - working: false
        agent: "testing"
        comment: "Found 'B.Tech' in hero bio text. The personal.bio field in mock.js still contained 'B.Tech Computer Science student'."
      - working: true
        agent: "testing"
        comment: "Fixed: Removed 'B.Tech' from personal.bio in mock.js. Verified: No #experience section, nav contains only Work/About/Contact (desktop and mobile), no education-related text anywhere on page (B.Tech, CGPA, school names, percentages)."

  - task: "Remove LeetCode achievements & CGPA from mock data / hero stats / about tags"
    implemented: true
    working: true
    file: "/app/frontend/src/mock/mock.js, /app/frontend/src/components/About.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Removed 8.03 CGPA and 300+ LeetCode entries from stats array. Removed 'Solved 300+ ... LeetCode' and CGPA lines from achievements array. Removed 'CSE Undergrad' & '300+ LeetCode' from About tags — replaced with ['Bengaluru', 'AI & ML', 'Full-Stack', 'Available']. Trimmed longBio to remove '300+ problems on LeetCode' mention. LeetCode profile link still remains in socials as requested."
      - working: true
        agent: "testing"
        comment: "Verified: No mention of 8.03, 300+ LeetCode, or CGPA anywhere on page. Hero stats show correct values (04 Projects shipped, 04 Certifications, 05 Languages spoken, 06 Focus areas). About section tags correctly display: Bengaluru, AI & ML, Full-Stack, Available. LeetCode profile link still present in Contact socials as expected."

  - task: "Fix alternating project image layout for even/odd rows"
    implemented: true
    working: true
    file: "/app/frontend/src/components/Projects.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Previously used 'md:[&>*:first-child]:order-2' with md:col-start-9 on text — the fixed col-start pinned text to right column regardless of order, causing broken layout. Rewrote row to conditionally set md:col-start-6 on image + md:col-start-1 on text for isOdd (2nd, 4th projects), else image col-start-1 / text col-start-9. Both children now share md:row-start-1 so they sit side-by-side. Should render image on right + text on left for indexes 1 and 3."
      - working: true
        agent: "testing"
        comment: "Verified at 1920px viewport: Row 1 (CodeGanak) image LEFT (200px), text RIGHT (1240px). Row 2 (Shop Floor) image RIGHT (850px), text LEFT (200px). Row 3 (Predictive Stock) image LEFT (200px), text RIGHT (1240px). Row 4 (Object Detection) image RIGHT (850px), text LEFT (200px). All rows have vertical alignment within 200px (side-by-side layout confirmed). Alternating layout working perfectly."

  - task: "Add GitHub links to projects & handle unlinked academic project"
    implemented: true
    working: true
    file: "/app/frontend/src/mock/mock.js, /app/frontend/src/components/Projects.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Added href + external:true for CodeGanak, Shop Floor SOP, Predictive Stock. Real-time Object Detection has href:null, external:false. Projects.jsx now renders <a target=_blank rel=noreferrer> for external links, and a plain <div> wrapper + 'Coursework — not public' label when href is null. Card image + bottom CTA both point to the same GitHub URL. Also changed Shop Floor client -> 'Independent Project' and Object Detection client -> 'Academic Project'."
      - working: true
        agent: "testing"
        comment: "Verified all 4 projects: Row 1 (CodeGanak) - image wrapper <a> with href=github.com/bhaski26/CodeGanak, target=_blank, rel=noreferrer, CTA 'View on GitHub', client 'Independent Product'. Row 2 (Shop Floor) - href=github.com/bhaski26/shop-floor-sop-assistant, target=_blank, rel=noreferrer, CTA 'View on GitHub', client 'Independent Project'. Row 3 (Predictive Stock) - href=github.com/bhaski26/bank-stock-prediction-lstm-finbert, target=_blank, rel=noreferrer, CTA 'View on GitHub', client 'Academic Project'. Row 4 (Object Detection) - image wrapper <div> (not <a>), no href, CTA shows 'Coursework — not public', client 'Academic Project'. All correct."

  - task: "Fix footer wordmark being cut off"
    implemented: true
    working: true
    file: "/app/frontend/src/components/Footer.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Previously used whitespace-nowrap + text-[clamp(5rem,22vw,22rem)] which made 'bhaskargowda.' overflow horizontally (only 'bhaskargow' was visible). Removed whitespace-nowrap, split into two block spans ('bhaskar' on line 1, italic 'gowda.' on line 2), and reduced font size to clamp(3.5rem,20vw,17rem). Full name should be visible now."
      - working: true
        agent: "testing"
        comment: "Verified: Footer h2 contains exactly 2 spans with text 'bhaskar' and 'gowda.', both display:block (stacked vertically). Wordmark fully visible within viewport bounds at all tested widths (1920px, 1440px, 768px, 390px). No horizontal overflow on page. Full name 'bhaskargowda.' displays correctly on two lines."

  - task: "Email socials button should open default mail composer (mailto)"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/components/Contact.jsx, /app/frontend/src/mock/mock.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "The 'Email' entry in socials uses url 'mailto:bhaskargowda726@gmail.com'. Previously the anchor had target=_blank rel=noreferrer which can block default mail client from opening on many systems. Now we conditionally strip target/rel when url starts with 'mailto:' or 'tel:' so clicking Email triggers the OS mail composer with bhaskargowda726@gmail.com as recipient. LinkedIn/GitHub/LeetCode still open in new tab."

metadata:
  created_by: "main_agent"
  version: "1.1"
  test_sequence: 1
  run_ui: true

test_plan:
  current_focus:
    - "Remove Education section and its nav link"
    - "Remove LeetCode achievements & CGPA from mock data / hero stats / about tags"
    - "Fix alternating project image layout for even/odd rows"
    - "Add GitHub links to projects & handle unlinked academic project"
    - "Fix footer wordmark being cut off"
    - "Email socials button should open default mail composer (mailto)"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
  - agent: "main"
    message: |
      Applied six bug-fix requests from user. All changes are frontend-only, no backend touched.
      Please verify the following on http://localhost:3000 :
      1. No Education section anywhere on the page. Nav (desktop pill + mobile menu) should NOT contain an "Experience" link — only Work / About / Contact.
      2. No mention of CGPA (8.03) or "300+ LeetCode" anywhere. Search the DOM text.
         - Stats grid on hero should show: 04 Projects shipped / 04 Certifications / 05 Languages spoken / 06 Focus areas.
         - Achievements list under "Certifications & Wins" must NOT contain CGPA or LeetCode lines.
         - About tags must NOT contain "300+ LeetCode" — they should read: Bengaluru, AI & ML, Full-Stack, Available.
      3. Scroll to Selected Work section. Verify layout at desktop width (>=1024px):
         - Project #01 CodeGanak: image LEFT, text RIGHT.
         - Project #02 Shop Floor SOP Assistant: image RIGHT, text LEFT (this was broken previously).
         - Project #03 Predictive Stock Modelling: image LEFT, text RIGHT.
         - Project #04 Real-time Object Detection: image RIGHT, text LEFT (this was broken previously).
         - Image and text must be side-by-side, roughly vertically centered — text must NOT appear stacked above / below the image on desktop.
      4. GitHub links:
         - Card image click and "View on GitHub" link for CodeGanak -> https://github.com/bhaski26/CodeGanak, target=_blank.
         - Shop Floor SOP -> https://github.com/bhaski26/shop-floor-sop-assistant, target=_blank. Client badge should read "Independent Project".
         - Predictive Stock -> https://github.com/bhaski26/bank-stock-prediction-lstm-finbert, target=_blank. Client "Academic Project".
         - Real-time Object Detection: NO clickable link; bottom label should read "Coursework — not public"; card wrapper should be a <div>, not <a>. Client "Academic Project".
      5. Scroll to footer. The giant wordmark should show BOTH "bhaskar" and "gowda." on two lines, fully visible within the viewport (no horizontal cut-off). No horizontal scroll should appear on the page.
      6. Contact section socials — the "Email" tile:
         - href must be exactly "mailto:bhaskargowda726@gmail.com".
         - Must NOT have target="_blank" and must NOT have rel="noreferrer".
         - Other socials (LinkedIn, GitHub, LeetCode) MUST still have target="_blank" and rel="noreferrer".
      Report any issue with a concrete DOM/CSS observation.
