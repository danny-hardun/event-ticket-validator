$(document).ready(function () {
  let node = $('#scanner');
  let nodeAwaiting = $('#awaiting');
  let nodeInvalid = $('#invalid');
  let nodeResult = $('#scan-result');
  let nodeScannerHistory = $('#scanner-history');
  let nodeValid = $('#valid');
  let rowCount = 0;

  node.on('change', function () {
    let ticketUrl = node.val();

    if (ticketUrl != '') {
     $.get(ticketUrl)
     .done(function (data) {
        rowCount++;

        nodeResult.html(data);
        let isValidTicket = false;
        let isValidShow = false;

        //console.log().find('.container'))
        //console.log($(data).find('.container').find('.alert-success'))
        nodeResult.find('.container').find('.alert-success').each(function (index, element) {
          isValidTicket = true;  
        });

        nodeResult.find('h3').each( function (index, element) {
          let eventTitle = $(element).html();
          if (eventTitle == '3 PM Sunday Ballet & Showcase - Coppelia Excerpts') {
            isValidShow = true;
          } else if (eventTitle == '3 PM Sunday Ballet &amp; Showcase - Coppelia Excerpts') {
            isValidShow = true;
          }
        });

        if (isValidShow && isValidTicket) {
          nodeAwaiting.addClass('hidden');
          nodeInvalid.addClass('hidden');
          nodeValid.removeClass('hidden');
          nodeScannerHistory.append('<div class="row">' + rowCount + '&nbsp; <button type="button" class="btn btn-success button-width">Valid Ticket</button>&nbsp;' + ticketUrl + '</div>');
        } else {
          nodeAwaiting.addClass('hidden');
          nodeInvalid.removeClass('hidden');
          nodeValid.addClass('hidden');
          nodeScannerHistory.append('<div class="row">' + rowCount + '&nbsp; <button type="button" class="btn btn-danger button-width">Invalid Ticket</button>&nbsp;' + ticketUrl + '</div>');
        }
     })
     .fail(function () {
       rowCount++;
       nodeAwaiting.addClass('hidden');
       nodeInvalid.removeClass('hidden');
       nodeValid.addClass('hidden');
       nodeScannerHistory.append('<div class="row">' + rowCount + '&nbsp; <button type="button" class="btn btn-danger button-width">Invalid URL</button>&nbsp;' + ticketUrl + '</div>');
     })
     .always(function () {
      node.val('');
      node.trigger('focus');
     });
    }
  });
});
