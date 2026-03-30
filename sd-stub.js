(function () {
  'use strict';

  var events = [];

  function sd() {
    var args = Array.from(arguments);
    var command = args[0];
    var entry;

    switch (command) {
      case 'create':
        entry = { command: 'create', accountId: args[1], propertyId: args[2], client: args[3] };
        console.log('[sd stub] create', entry);
        break;

      case 'dataLayer':
        entry = { command: 'dataLayer', payload: args[1] };
        console.log('[sd stub] dataLayer', args[1]);
        break;

      default:
        entry = { command: command, args: args.slice(1) };
        console.log('[sd stub] unknown command:', command, args.slice(1));
        break;
    }

    events.push(entry);
  }

  // Replay anything queued before this script loaded
  var queued = window['sd'] && window['sd'].q ? window['sd'].q : [];
  window['sd'] = sd;
  window['sd'].events = events;
  window['ShiftAnalyticsObject'] = 'sd';
  queued.forEach(function (call) { sd.apply(null, call); });

})();
