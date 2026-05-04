function lookup_feild(ExecutionContext)
{
    var formcontext = ExecutionContext.getFormContect();
    var student = formcontext.getAttribute("Student_name").getValue();
    if(student!=null)
    {

        console.log(student[0].id);
    }
    else
    {
        console.log("Lookup is Empty");
    }

}