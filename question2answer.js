function req2(executionContext)
{
    var formContext = executionContext.getFormContext();

    var contractLookup = formContext
        .getAttribute("crb_contractid")
        .getValue();

    if(contractLookup && contractLookup.length > 0)
    {
        var contractId = contractLookup[0].id
            .replace("{","")
            .replace("}","");

        var totalAcres = 0;
        var totalRecords = 0;
        var dateArray = [];

        Xrm.WebApi.online.retrieveMultipleRecords(
            "crb_contractactivityreport",
            "?$select=crb_name,crb_acres,crb_certifieddate&$filter=crb_status eq 100000001 and _crb_contractid_value eq " + contractId
        ).then(
            function success(result)
            {
                totalRecords = result.entities.length;

                for(var i = 0; i < result.entities.length; i++)
                {
                    var record = result.entities[i];

                    totalAcres += record.crb_acres || 0;

                    dateArray.push(
                        record.crb_certifieddate
                    );
                }

                console.log("Total Acres =", totalAcres);
                console.log("Total Records =", totalRecords);
                console.log("Dates =", dateArray);
            },
            function(error)
            {
                console.log(error.message);
            }
        );
    }
}