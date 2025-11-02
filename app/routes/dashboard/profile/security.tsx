export default function Security() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Security Settings</h2>
      <div className="space-y-6">
        <div>
          <h3 className="font-medium mb-2">Change Password</h3>
          <form className="space-y-3">
            <input type="password" placeholder="Current Password" className="w-full border rounded px-3 py-2" />
            <input type="password" placeholder="New Password" className="w-full border rounded px-3 py-2" />
            <input type="password" placeholder="Confirm Password" className="w-full border rounded px-3 py-2" />
            <button className="bg-blue-500 text-white px-4 py-2 rounded">Update Password</button>
          </form>
        </div>
        <div>
          <h3 className="font-medium mb-2">Two-Factor Authentication</h3>
          <button className="bg-green-500 text-white px-4 py-2 rounded">Enable 2FA</button>
        </div>
      </div>
    </div>
  );
}