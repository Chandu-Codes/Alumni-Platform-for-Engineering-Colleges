const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { users, events, jobs, news, forumPosts } = require('../data/store');
const { auth } = require('../middleware/auth');

const router = express.Router();

// ---- ALUMNI ----
router.get('/alumni', auth, (req, res) => {
  const { batch, branch, search } = req.query;
  let result = users.filter(u => u.role === 'alumni').map(({ password, ...u }) => u);
  if (batch) result = result.filter(u => u.batch === batch);
  if (branch) result = result.filter(u => u.branch === branch);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.company.toLowerCase().includes(q) ||
      u.designation.toLowerCase().includes(q) ||
      u.location.toLowerCase().includes(q)
    );
  }
  res.json(result);
});

router.get('/alumni/:id', auth, (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  const { password, ...userData } = user;
  res.json(userData);
});

// ---- EVENTS ----
router.get('/events', (req, res) => res.json(events));

router.post('/events', auth, (req, res) => {
  const event = { id: uuidv4(), ...req.body, registrations: 0, registeredUsers: [], status: 'upcoming' };
  events.push(event);
  res.status(201).json(event);
});

router.post('/events/:id/register', auth, (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (event.registeredUsers.includes(req.user.id)) return res.status(400).json({ message: 'Already registered' });
  event.registeredUsers.push(req.user.id);
  event.registrations++;
  res.json({ message: 'Registered successfully', event });
});

router.delete('/events/:id/register', auth, (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ message: 'Not found' });
  event.registeredUsers = event.registeredUsers.filter(id => id !== req.user.id);
  event.registrations = Math.max(0, event.registrations - 1);
  res.json({ message: 'Unregistered', event });
});

// ---- JOBS ----
router.get('/jobs', (req, res) => {
  const { type, search } = req.query;
  let result = [...jobs];
  if (type) result = result.filter(j => j.type === type);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(j => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some(s => s.toLowerCase().includes(q)));
  }
  res.json(result);
});

router.post('/jobs', auth, (req, res) => {
  const poster = users.find(u => u.id === req.user.id);
  const job = {
    id: uuidv4(),
    ...req.body,
    postedBy: req.user.id,
    postedByName: poster?.name || req.user.name,
    postedAt: new Date().toISOString().split('T')[0],
    applicants: 0,
    status: 'active'
  };
  jobs.push(job);
  res.status(201).json(job);
});

router.post('/jobs/:id/apply', auth, (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  job.applicants++;
  res.json({ message: 'Application submitted!', job });
});

// ---- NEWS ----
router.get('/news', (req, res) => res.json(news));

router.post('/news', auth, (req, res) => {
  const item = {
    id: uuidv4(),
    ...req.body,
    author: req.user.name,
    publishedAt: new Date().toISOString().split('T')[0]
  };
  news.unshift(item);
  res.status(201).json(item);
});

// ---- FORUM ----
router.get('/forum', (req, res) => res.json(forumPosts));

router.post('/forum', auth, (req, res) => {
  const post = {
    id: uuidv4(),
    ...req.body,
    author: req.user.name,
    authorId: req.user.id,
    likes: 0,
    comments: 0,
    postedAt: new Date().toISOString().split('T')[0],
    likedBy: []
  };
  forumPosts.unshift(post);
  res.status(201).json(post);
});

router.post('/forum/:id/like', auth, (req, res) => {
  const post = forumPosts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (post.likedBy.includes(req.user.id)) {
    post.likedBy = post.likedBy.filter(id => id !== req.user.id);
    post.likes--;
  } else {
    post.likedBy.push(req.user.id);
    post.likes++;
  }
  res.json(post);
});

// ---- STATS ----
router.get('/stats', (req, res) => {
  res.json({
    totalAlumni: users.filter(u => u.role === 'alumni').length,
    totalEvents: events.length,
    totalJobs: jobs.length,
    totalNews: news.length,
    upcomingEvents: events.filter(e => e.status === 'upcoming').length,
    activeJobs: jobs.filter(j => j.status === 'active').length,
    batches: [...new Set(users.map(u => u.batch).filter(Boolean))],
    branches: [...new Set(users.map(u => u.branch).filter(Boolean))]
  });
});

module.exports = router;
