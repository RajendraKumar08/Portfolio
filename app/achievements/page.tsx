const achievements = [
  '1st Place, Coding Event – Avishkar, MNNIT',
  'CodeChef 2-Star with a rating of 1422',
  '1st Place, Calculitra B-Roll Competition – Chitsrangan, MNNIT',
  'Built and shipped two end-to-end product experiences with real user and business workflows',
]

export default function AchievementsPage() {
  return (
    <div className="container page-section reveal">
      <div className="section-heading">
        <span className="section-kicker">Achievements</span>
        <h1>Recognition that reflects both technical depth and creative execution.</h1>
      </div>

      <div className="glass-card achievement-list reveal">
        <ul className="bullet-list">
          {achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </div>

      <div className="stats-grid">
        <div className="glass-card small-card reveal">
          <span className="metric">1620</span>
          <p>LeetCode Max Rating</p>
        </div>
        <div className="glass-card small-card reveal">
          <span className="metric">961</span>
          <p>Codeforces Max Rating</p>
        </div>
        <div className="glass-card small-card reveal">
          <span className="metric">1422</span>
          <p>CodeChef Max Rating</p>
        </div>
      </div>
    </div>
  )
}
