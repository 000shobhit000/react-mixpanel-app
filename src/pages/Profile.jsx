import mixpanel from "mixpanel-browser";
import { useEffect } from 'react';

function Profile() {
  const userIdForLogout = localStorage.getItem('user_id');
  if (mixpanel && userIdForLogout) {
    mixpanel.track("User Logged Out", {
      user_id: userIdForLogout,
    });
  }

  useEffect(() => {
    const userId = localStorage.getItem('user_id');
    const loginMethod = localStorage.getItem('login_method') || 'unknown';

    if (mixpanel && userId) {
      mixpanel.track("User Logged In", {
        user_id: userId,
        login_method: loginMethod,
      });
    }
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <p>User profile page coming soon...</p>
    </div>
  );
}
export default Profile;