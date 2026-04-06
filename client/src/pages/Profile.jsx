import { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    username: '',
    bio: '',
    profilePhoto: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
      const res = await axios.get('/api/users/profile', config);
      setFormData({
          username: res.data.username || '',
          bio: res.data.bio || '',
          profilePhoto: res.data.profilePhoto || ''
      });
    } catch (err) {
      console.error('Error fetching profile', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      // Basic validation
      if (file.size > 2 * 1024 * 1024) { // 2MB
          setMessage('Error: Image must be less than 2MB');
          return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
          setFormData({ ...formData, profilePhoto: reader.result }); // Base64 string
      };
      reader.readAsDataURL(file);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const config = { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } };
      const res = await axios.put('/api/users/profile', formData, config);
      
      // Update local storage user state globally so Navbar updates
      const updatedUser = { ...user, username: res.data.username, profilePhoto: res.data.profilePhoto };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      if (setUser) setUser(updatedUser);

      setMessage('Profile successfully updated!');
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center mt-20 text-slate-400">Loading Profile...</div>;

  return (
    <div className="py-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Profile</h1>
        <p className="text-slate-400">Manage your personal settings and developer persona.</p>
      </div>

      <div className="glass p-8 rounded-2xl border border-slate-700 bg-slate-800/50">
        {message && (
            <div className={`p-4 rounded-lg mb-6 ${message.includes('Error') ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-green-500/20 text-green-400 border border-green-500/50'}`}>
                {message}
            </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Avatar Section */}
          <div className="flex flex-col items-center sm:flex-row sm:items-start gap-6 border-b border-slate-700 pb-8">
              <div className="relative group">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-slate-700 bg-slate-900 shadow-xl">
                      {formData.profilePhoto ? (
                          <img src={formData.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-slate-500">
                              {formData.username.charAt(0).toUpperCase()}
                          </div>
                      )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-brand-600 hover:bg-brand-500 text-white w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-lg transition-transform hover:scale-110">
                      <span>📷</span>
                      <input type="file" accept="image/png, image/jpeg" className="hidden" onChange={handlePhotoUpload} />
                  </label>
              </div>
              <div className="flex-1 text-center sm:text-left pt-2">
                  <h3 className="text-lg font-bold text-white mb-1">Profile Picture</h3>
                  <p className="text-sm text-slate-400 mb-4">PNG or JPEG under 2MB. This image will represent you on the leaderboard.</p>
                  <label className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer inline-block">
                      Upload New Photo
                      <input type="file" accept="image/png, image/jpeg" className="hidden" onChange={handlePhotoUpload} />
                  </label>
              </div>
          </div>

          <div className="pt-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Display Username</label>
            <input required type="text" name="username" value={formData.username} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-brand-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Biography</label>
            <textarea name="bio" value={formData.bio} onChange={handleChange} rows="4" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-brand-500" placeholder="Tell the community about yourself, your skills, and what you are learning..." />
          </div>

          <div className="pt-4 border-t border-slate-700 flex justify-end">
             <button type="submit" disabled={saving} className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-brand-500/30">
                {saving ? 'Saving...' : 'Save Changes'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
