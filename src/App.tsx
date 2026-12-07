import { Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { Seo } from '@/components/common/Seo'
import { InstallAppButton } from '@/components/common/InstallAppButton'

import { Home } from '@/pages/Home'
import { About } from '@/pages/About'
import { LifeStory } from '@/pages/LifeStory'
import { Projects } from '@/pages/Projects'
import { MediaPortfolio } from '@/pages/MediaPortfolio'
import { Gallery } from '@/pages/Gallery'
import { Achievements } from '@/pages/Achievements'
import { Blog } from '@/pages/Blog'
import { BlogPostPage } from '@/pages/BlogPost'
import { Contact } from '@/pages/Contact'
import { OurStory } from '@/pages/OurStory'
import { Login } from '@/pages/Login'
import { NotFound } from '@/pages/NotFound'

import { PersonalMemories } from '@/pages/private/PersonalMemories'
import { LoveStories } from '@/pages/private/LoveStories'
import { LoveStoryDetail } from '@/pages/private/LoveStoryDetail'

import { Dashboard } from '@/pages/admin/Dashboard'
import { ProfileAdmin } from '@/pages/admin/ProfileAdmin'
import { StoryAdmin } from '@/pages/admin/StoryAdmin'
import { ProjectsAdmin } from '@/pages/admin/ProjectsAdmin'
import { MediaAdmin } from '@/pages/admin/MediaAdmin'
import { GalleryAdmin } from '@/pages/admin/GalleryAdmin'
import { AchievementsAdmin } from '@/pages/admin/AchievementsAdmin'
import { BlogAdmin } from '@/pages/admin/BlogAdmin'
import { SocialAdmin } from '@/pages/admin/SocialAdmin'
import { MessagesAdmin } from '@/pages/admin/MessagesAdmin'
import { MemoriesAdmin } from '@/pages/admin/MemoriesAdmin'
import { LoveStoriesAdmin } from '@/pages/admin/LoveStoriesAdmin'

export function App() {
  return (
    <>
      <Seo />
      <InstallAppButton />
      <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/story" element={<LifeStory />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/media" element={<MediaPortfolio />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/our-story" element={<OurStory />} />

        <Route
          path="/private/memories"
          element={
            <ProtectedRoute>
              <PersonalMemories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/private/love-stories"
          element={
            <ProtectedRoute>
              <LoveStories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/private/love-stories/:id"
          element={
            <ProtectedRoute>
              <LoveStoryDetail />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<ProfileAdmin />} />
        <Route path="story" element={<StoryAdmin />} />
        <Route path="projects" element={<ProjectsAdmin />} />
        <Route path="media" element={<MediaAdmin />} />
        <Route path="gallery" element={<GalleryAdmin />} />
        <Route path="achievements" element={<AchievementsAdmin />} />
        <Route path="blog" element={<BlogAdmin />} />
        <Route path="social" element={<SocialAdmin />} />
        <Route path="messages" element={<MessagesAdmin />} />
        <Route path="memories" element={<MemoriesAdmin />} />
        <Route path="love-stories" element={<LoveStoriesAdmin />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
      </Routes>
    </>
  )
}
