$(document).ready(function () {

    $("#Login").click(function () {
        username = $("#exampleInputEmail1").val();
        password = $("#exampleInputPassword1").val();

        // The plaintext password is sent over HTTPS and verified server-side
        // against the PBKDF2 hash; client-side hashing is no longer used.
        if (username != "" && password != "") {
            $.post("/LogIn", {email: username, password: password, channel: 'webapp'}, function (data) {
                console.log(data)
                var JSONdata = JSON.parse(data);
                //console.log(JSONdata.message + ", " + JSONdata.statusCode)
                if (JSONdata.statusCode == 1000 || JSONdata.statusCode == 2101) {
                    window.location.replace("/html/devices.html")
                } else if (JSONdata.statusCode == 2103 || JSONdata.statusCode == 2104 || JSONdata.statusCode == 2000 || JSONdata.statusCode == 2107) {
                    // show an alert only for these errors
                    alert(JSONdata.message)
                }
            })
        } else {
            alert("Missing field! please enter all information.")
        }
    })

})
