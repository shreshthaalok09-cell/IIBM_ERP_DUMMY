/* Mock-only sign-in helper. It does not authenticate or create a secure session. */
window.IIBMAuth = (() => {
  function demoSignIn(role, identifier, password) {
    if (!String(identifier || '').trim() || !String(password || '').trim()) {
      return {ok:false,message:'Enter your ID/email and password to continue.'};
    }
    if (String(password).length < 4) {
      return {ok:false,message:'For this demo, use a password with at least 4 characters.'};
    }
    return {ok:true,message:`Demo ${role} sign-in successful. Authentication is not connected.`};
  }
  function signOut() { return {ok:true,message:'This demo does not maintain a signed-in session.'}; }
  return {demoSignIn,signOut};
})();
