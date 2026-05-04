var ankit = ankit || {};

ankit.demo = function (ExecutionContext)
{
    var formcontext = ExecutionContext.getformContext();
    var lookupvalue = formcontext.getAttribute("new_lookup_filed").getValue();

    if(lookupvalue)
    {
        var lookuoId = lookupvalue[0].id.replace("{","").replace("}","");
        var entityname = lookupvalue[0].entityType;

        console.log("Lookup Id:",lookuoId);
        console.log("Entity Name",entityname);

        Xrm.WebApi.retrieveRecord(entityname,lookuoId,"?$select=name,new_field1").then(
            function success(result)
            {
                console.log("Record fetched:");
            },
            function(error){
                    console.log("Error:",error.message);
            }
        )

        }
}

ankit.showthesubgriddata = function(ExecutionContext)
{
    var formcontext = ExecutionContext.getformContext();
    var value = formcontext.getAttribute("blmfirs_name").getValue();

    if(value)
    {
        console.log(value);
    }
    }