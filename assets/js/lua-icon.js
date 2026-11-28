(function () {
  var aliases = {
    lua: 'lua'
  };

  function updateIcons() {
    document.querySelectorAll('.vp-code-block-title-text').forEach(function (title) {
      var filename = title.getAttribute('data-title') || '';
      var extension = filename.split('.').pop().toLowerCase();

      var icon = aliases[extension];

      if (icon) {
        title.setAttribute('data-icon', icon);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', updateIcons);
  document.addEventListener('turbo:load', updateIcons);
})();