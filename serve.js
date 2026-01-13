$(document).ready(function() {
    // 1. Properly initialize the table once when the page loads
    var myTable = $('#myTable').DataTable({
        deferRender: true,
        scrollY: 400,
        scroller: true,
        columns: [
            { data: 'formatted_date' },
            { data: 'value_id' },
            { data: 'value_number' },
            { data: 'value_summary' },
            { data: 'areakey' },
            { data: 'medium' },
            { data: 'unit' }
        ]
    });

    $("#connect").click(function(event) { // Added 'event' parameter
        event.preventDefault();

        var data_json = {
            server_val: $('#server').val(),
            db_name: $('#database').val(),
            username: $('#user').val(),
            password: $('#pass').val(),
            xml_path: $('#xml').val()
        };

        // Call /connect to get the table data
        $.ajax({
            url: '/connect',
            type: 'POST',
            contentType: "application/json",
            dataType: "json",
            data: JSON.stringify(data_json),
            success: function(response) {
                console.log("Data received:", response);

                // 2. Clear the old data and add the new response data to the table
                myTable.clear().rows.add(response).draw();

                alert("Table updated with " + response.length + " rows!");
            },
            error: function(xhr, status, error) {
                console.error("Ajax error:", status, error);
            }
        });
    });
});