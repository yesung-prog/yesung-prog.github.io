// Forwards Cafe24 OAuth / app-launch query parameters to the local app on this PC.
// No secrets live here: the auth code is single-use, expires in 1 minute,
// and can only be exchanged together with the client secret kept on the local PC.
(function () {
  var LOCAL = 'http://localhost:8443';
  var q = window.location.search;
  var params = new URLSearchParams(q);
  var target = params.has('code') || params.has('error')
    ? LOCAL + '/callback' + q
    : LOCAL + '/' + q;
  var link = document.getElementById('go');
  if (link) link.href = target;
  if (q) window.location.replace(target);
})();
