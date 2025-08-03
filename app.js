async function getUser() {
  const username = document.getElementById('usernameInput').value.trim();
  const cardContainer = document.getElementById('cardContainer');
  const searchSection = document.getElementById('searchSection');

  if (!username) {
    cardContainer.innerHTML = `<p style="color: yellow;">Please enter a username.</p>`;
    return;
  }

  cardContainer.innerHTML = `<p style="color:white;">Loading...</p>`;

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("❌ GitHub user not found");
    }

    const data = await response.json();

    const cardHTML = `
      <div class="card">
        <img src="${data.avatar_url}" alt="${data.login}" />
        <h2>${data.name || data.login}</h2>
        <p><strong>Followers:</strong> ${data.followers}</p>
        <p><strong>Following:</strong> ${data.following}</p>
        <p><strong>Public Repos:</strong> ${data.public_repos}</p>
        <a href="${data.html_url}" target="_blank" class="github-btn">Visit GitHub Profile</a>
      </div>
    `;

    // ✅ Hide search section, show card
    searchSection.style.display = 'none';
    cardContainer.innerHTML = cardHTML;

  } catch (error) {
    cardContainer.innerHTML = `<p style="color: yellow; font-weight: bold;">${error.message}</p>`;
  }
}
