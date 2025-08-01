require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})


const githubData={
"login": "Abhishek-roy-221",
  "id": 220205140,
  "node_id": "U_kgDODSAQVA",
  "avatar_url": "https://avatars.githubusercontent.com/u/220205140?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Abhishek-roy-221",
  "html_url": "https://github.com/Abhishek-roy-221",
  "followers_url": "https://api.github.com/users/Abhishek-roy-221/followers",
  "following_url": "https://api.github.com/users/Abhishek-roy-221/following{/other_user}",
  "gists_url": "https://api.github.com/users/Abhishek-roy-221/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Abhishek-roy-221/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Abhishek-roy-221/subscriptions",
  "organizations_url": "https://api.github.com/users/Abhishek-roy-221/orgs",
  "repos_url": "https://api.github.com/users/Abhishek-roy-221/repos",
  "events_url": "https://api.github.com/users/Abhishek-roy-221/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Abhishek-roy-221/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 2,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2025-07-10T13:32:47Z",
  "updated_at": "2025-07-10T13:33:05Z"
}
app.get('/youtube',(req,res)=>{
    res.send('<h2>Hello</h2>')
})
  
app.get('/github',(req,res)=>{
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
