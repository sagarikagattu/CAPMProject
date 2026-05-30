module.exports = cds.service.impl( async function(){
    // Step-1 : Get the employee object from the service entities
    let { EmployeeSrv, ProductSrv, PurchaseOrderSrv } = this.entities;

    this.on('getHighestPrice', async(request, response) => {
        try{
            // Step-2 : Create an object for the transaction
            const tx = cds.tx(request);
 
            // Step-3 : Get price of a product using Transaction object
            const response = await tx.read(ProductSrv).orderBy({
                PRICE : 'desc'
            }).limit(10);
 
            // Step-4 : Return the response
            return response;
        } catch(error) {
            return "Error : " + error;
        }
    });
 
    // Step-2 : Implment the logic to get the highest salary employee details
    this.on('gethighestSalary', async(request, response) => {
        try{
            // Step-3 : Create an object for the transaction
            const tx = cds.tx(request);
 
            // Step-4 : Get salary of an employee using Transaction object
            const response = await tx.read(EmployeeSrv).orderBy({
                salaryAmount : 'desc'
            }).limit(10);
 
            // Step-5 : Return the response
            return response;
        } catch(error) {
            return "Error : " + error;
        }
    })
     
    // Step - 1 : Implement pre-checks before updating the salary of an employee using this.before()
    this.before('UPDATE', EmployeeSrv, async (request, response) => {
        console.log("Salary : ", request.data);
        // Step - 2 : Check if the salary amount is greater than 100000, if yes then throw an error message
        if(parseFloat(request.data.salaryAmount) > 100000){
            request.error(500, "You are not authorized to update the salary. Please get the approval from your line manager.");
        }
    })
    this.on('discountPrice', async(request, response) => {
        try{
            const ID = request.params[0];
            const tx = cds.tx(request);

            await tx.update(PurchaseOrderSrv).set({
                GROSS_AMOUNT : {'-=' : 1000},
                NET_AMOUNT : {'-=' : 800},
                TAX_AMOUNT : {'-=' : 200}
            }).where(ID);
            return "Price discounted successfully.";
        } catch(error) {
            return "Error : " + error;
        }
    })
    this.on("largestOrderTop10", async(request, response) => {
        try{
            const tx = cds.tx(request);
            const response = await tx.read(PurchaseOrderSrv).orderBy({
                GROSS_AMOUNT : 'desc'
            }).limit(10);
            return response;
        } catch(error) {
            return "Error : " + error;
        }
    })


});

 