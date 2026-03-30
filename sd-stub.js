(function () {
  'use strict';

  function sd() {
    var args = Array.from(arguments);
    var command = args[0];

    switch (command) {
      case 'create':
        console.log('[sd stub] create', {
          accountId: args[1],
          propertyId: args[2],
          client: args[3],
        });
        break;

      case 'dataLayer':
        console.log('[sd stub] dataLayer', args[1]);
        break;

      default:
        console.log('[sd stub] unknown command:', command, args.slice(1));
        break;
    }
  }

  // Replay anything queued before this script loaded
  var queued = window['sd'] && window['sd'].q ? window['sd'].q : [];
  window['sd'] = sd;
  window['ShiftAnalyticsObject'] = 'sd';
  queued.forEach(function (call) { sd.apply(null, call); });

})();
