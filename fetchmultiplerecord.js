practice question 1 
function fetchappriveddata(executionContext)
{
	var formcontext = executionContext.getFormContext();
	
    var totalAcres = 0;
    var reportNames = [];
     Xrm.WebApi.online.retrieveMultipleRecords(
        "crb_contractactivityreport",
        "?$select=crb_name,crb_acres,crb_certifieddate&$filter=crb_status eq '100000001'"
    ).then(
        function success(result)
        {
            for(i=0;i<result.entities.length;i++)
            {
                totalAcres += result.entities[i].crb_acres;
                reportNames.push(result.entities[i].crb_name);;
            }

        },
        function(error)
        {
            console.log(error.message);
        }
    )

    console.log("Total Acres = ",totalAcres);
    console.log("Report Names = ", reportNames);
}